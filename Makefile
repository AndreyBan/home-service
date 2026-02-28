build:
	#python3 init_env.py && \
	cd nuxt-app/ && \
	bun i && \
	cd .. && \
	docker compose -f docker-compose.local.yml up -d --build
restart:
	docker compose -f docker-compose.local.yml down && \
	docker compose -f docker-compose.local.yml up -d --force-recreate --build
clear:
	docker compose -f docker-compose.local.yml down && \
	rm -rf nuxt-app/node_modules nuxt-app/.nuxt nuxt-app/.output
