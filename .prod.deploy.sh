#!/bin/bash

TAG=1.0.0
CONTAINER_NAME=demo-api

#IMAGE=registry.gitlab.com/kittiphan.s/$CONTAINER_NAME:$TAG
#docker pull $IMAGE;

IMAGE=ksorn/demo-api:$TAG

docker stop $CONTAINER_NAME;
docker rm -f $CONTAINER_NAME;

docker run -itd --restart always --log-opt max-size=1g --name $CONTAINER_NAME -p 8000:3000 -e TZ=Asia/Bangkok $IMAGE;