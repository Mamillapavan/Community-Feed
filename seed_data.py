import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from django.contrib.auth import get_user_model
from feed.models import Post, Comment, PostLike, CommentLike

User = get_user_model()

# Create users
u1, _ = User.objects.get_or_create(username='alice', defaults={'email': 'alice@test.com'})
u2, _ = User.objects.get_or_create(username='bob', defaults={'email': 'bob@test.com'})
u3, _ = User.objects.get_or_create(username='charlie', defaults={'email': 'charlie@test.com'})

# Create posts
p1 = Post.objects.create(author=u1, content='Just launched our new feed feature!')
p2 = Post.objects.create(author=u2, content='Django is awesome for building APIs')

# Create comments
c1 = Comment.objects.create(post=p1, author=u2, content='Love it! Great work')
c2 = Comment.objects.create(post=p1, author=u3, content='Amazing!')
c3 = Comment.objects.create(post=p2, author=u1, content='100% agree')
c4 = Comment.objects.create(post=p2, author=u2, parent=c3, content='Right? DRF is magical')

# Add likes
PostLike.objects.create(user=u3, post=p1)
PostLike.objects.create(user=u1, post=p2)
CommentLike.objects.create(user=u1, comment=c1)
CommentLike.objects.create(user=u2, comment=c2)
CommentLike.objects.create(user=u3, comment=c3)
CommentLike.objects.create(user=u1, comment=c4)

print("✅ Test data created!")
