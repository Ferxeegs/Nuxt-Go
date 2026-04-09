FROM nginx:1.27-alpine

COPY includes/ /etc/nginx/includes/
COPY conf.d/00-map.conf /etc/nginx/conf.d/00-map.conf
COPY conf.d/prod.conf /etc/nginx/conf.d/default.conf
