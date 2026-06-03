from .base import *

DEBUG = True

PRODUCCION = False

ALLOWED_HOSTS = ["*"]

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.mysql",
        "NAME": "physiostorydb",
        "USER": "physiostory",
        "PASSWORD": "pspassword",
        "HOST": "db",
        "PORT": "3306",
    }
}

CORS_ORIGIN_ALLOW_ALL = True