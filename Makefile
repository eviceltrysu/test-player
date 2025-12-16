build:
	docker build -t player-app .
start:
	docker run -p 8080:80 player-app