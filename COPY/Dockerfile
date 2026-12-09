FROM almalinux:9
RUN dnf install nginx -y
RUN rm -rf /usr/share/nginx/html/*
COPY Login-page/ /usr/share/nginx/html/
# COPY Netflix-page/ /usr/share/nginx/html/
CMD ["nginx", "-g", "daemon off;"]