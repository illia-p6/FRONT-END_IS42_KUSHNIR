#!/usr/bin/env bash
# Використання: bash publish.sh https://github.com/illia-p6/FRONT-END_IS42_KUSHNIR.git
set -e
[ -z "$1" ] && { echo "Вкажи адресу репозиторію"; exit 1; }
git init -b main
git add README.md .gitignore publish.sh && git commit -m "README та інструкції запуску"
for i in 1 2 3 4 5 6 7 8; do
  git add "lab$i" && git commit -m "Лабораторна робота №$i" && git tag "lab$i"
done
git add extra2 && git commit -m "Додаткове завдання 2: експерименти з онлайн-курсу" && git tag extra2
git remote add origin "$1"
git push -u origin main --tags
