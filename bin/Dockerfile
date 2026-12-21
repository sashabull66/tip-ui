FROM docker-hub.binary.alfabank.ru/alfabankui/arui-scripts:24.14.1-slim

ARG ROOT_LOCATION

WORKDIR /app

ADD $ROOT_LOCATION/bin/start.sh .
ADD $ROOT_LOCATION/bin/nginx.conf .

RUN chown -R nginx:nginx /app && \
       mkdir -p /var/lib/nginx && \
       chown -R nginx:nginx /var/lib/nginx && \
       chown -R nginx:nginx /var/log/nginx && \
       chown -R nginx:nginx /etc/nginx/conf.d

RUN touch /var/run/nginx.pid && \
    chown -R nginx:nginx /var/run/nginx.pid

USER nginx

COPY --chown=nginx:nginx $ROOT_LOCATION/public ./public

# Automatically leverage output traces to reduce image size
#
# https://nextjs.org/docs/advanced-features/output-file-tracing

COPY --chown=nginx:nginx $ROOT_LOCATION/.next/standalone ./standalone
COPY --chown=nginx:nginx $ROOT_LOCATION/.next/static ./_next/static

RUN chmod +x /app/start.sh

ENV HOSTNAME "0.0.0.0"

EXPOSE 8080

CMD ["/app/start.sh"]