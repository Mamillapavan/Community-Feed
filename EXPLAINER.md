**The Tree**

- Modeling: `Comment` has `parent` FK to self and `post` FK to Post. This allows arbitrary nesting.
- Efficient loading: to avoid N+1, when serializing a post we fetch all comments for the post in one query with `select_related('author')` and `annotate(like_count=Count('likes'))`. We then materialize the comments into a dict keyed by id and build the nested tree in memory (single DB query for comments + one for posts). This prevents an extra query per comment.

**The Math (Last 24h Leaderboard)**

QuerySet used (in `feed/views.py`):

```python
from django.utils import timezone
from datetime import timedelta
from django.db.models import Count, Q, F

since = timezone.now() - timedelta(days=1)
users = User.objects.annotate(
    post_likes=Count('posts__likes', filter=Q(posts__likes__created_at__gte=since)),
    comment_likes=Count('comments__likes', filter=Q(comments__likes__created_at__gte=since)),
).annotate(
    karma=F('post_likes') * 5 + F('comment_likes')
).order_by('-karma')[:5]
```

This dynamically computes Karma from like transactions in the last 24 hours without storing daily counters.

**AI Audit**

One issue the AI initially produced was a naive serialization that fetched replies recursively, causing an N+1 query pattern (one DB query per comment to fetch children). I fixed it by changing the approach to fetch all comments for a post in one query and build the tree in memory using a dict keyed by comment id. This reduces the queries to O(1) for comments per post.

Another potential concurrency bug was attempting to `create()` a Like record without protecting against race conditions. I fixed it by using `transaction.atomic()` and `get_or_create()` and a unique DB constraint (`unique_together`) on likes; this prevents duplicate likes even under concurrent requests.
