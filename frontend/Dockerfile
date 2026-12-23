FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
# Archivos ya comprimidos para gzip_static. Los .html no: los juegos los modifica sub_filter al vuelo.
RUN find dist -type f \( -name '*.js' -o -name '*.css' -o -name '*.wasm' -o -name '*.data' -o -name '*.svg' -o -name '*.json' \) -size +1k \
    -exec sh -c 'for f do gzip -9 -c "$f" > "$f.gz"; done' _ {} +
FROM nginx:1.28-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Si la configuración tiene un error, la imagen no se publica y el sitio sigue con la anterior
RUN nginx -t
EXPOSE 80
