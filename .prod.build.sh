#!/bin/bash
# git pull

yarn
yarn build

TAG=1.0.0

#IMAGE=registry.gitlab.com/kittiphan.s/demo-api:$TAG

IMAGE=ksorn/demo-api:$TAG

docker image build -t $IMAGE -f Dockerfile.prod . --platform linux/amd64

#docker push $IMAGE

echo $TAG
