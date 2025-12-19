import os
import sys
from sqlalchemy import engine_from_config, pool
from alembic import context

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.config import get_settings  # noqa: E402
from app.models import Base  # noqa: E402

# Alembic Config object
config = context.config
settings = get_settings()
config.set_main_option("sqlalchemy.url", settings.database_url)

target_metadata = Base.metadata


def run_migrations_offline():
    url = config.get_main_option("sqlalchemy.url")
    context.configure(url=url, target_metadata=target_metadata, literal_binds=True, compare_type=True)

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online():
    print(config.config_ini_section)
    print(config.get_section(config.config_ini_section, {}))
    if 1==1:
        print("Using database URL from settings")
        connectable = engine_from_config(
            {
                "sqlalchemy.url": settings.database_url,
            },
            prefix="sqlalchemy.",
            poolclass=pool.NullPool,
        )
        #return
    connectable = engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    with connectable.connect() as connection:
        context.configure(connection=connection, target_metadata=target_metadata, compare_type=True)

        with context.begin_transaction():
            print("Running migrations")
            context.run_migrations()


if context.is_offline_mode():
    print("Running migrations offline")
    #run_migrations_offline()
else:
    print("Running migrations online")
    run_migrations_online()
