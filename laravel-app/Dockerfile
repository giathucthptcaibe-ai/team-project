FROM php:8.3-cli
RUN apt-get update && apt-get install -y \
    git unzip libzip-dev libpng-dev libonig-dev \
    && docker-php-ext-install pdo pdo_mysql zip mbstring
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer
WORKDIR /var/www/html
CMD ["sh", "-c", "if [ -f artisan ]; then [ -d vendor ] || composer install; php artisan serve --host=0.0.0.0 --port=8000; else tail -f /dev/null; fi"]
