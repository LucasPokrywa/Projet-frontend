import json
import sys
import urllib.request

BASE_URL = "http://127.0.0.1:5000"
PASSWORD = sys.argv[1]  
COLLECTION = "postman/Quiz - 20 questions culture generale.postman_collection.json"


def call(method, path, body=None, token=None):
    headers = {"Content-Type": "application/json"}
    if token:
        headers["Authorization"] = "Bearer " + token
    data = json.dumps(body).encode("utf-8") if body is not None else None
    request = urllib.request.Request(BASE_URL + path, data=data, headers=headers, method=method)
    with urllib.request.urlopen(request) as response:
        return response.read().decode("utf-8")


token = json.loads(call("POST", "/login", {"password": PASSWORD}))["token"]
print("Connexion")
call("POST", "/rebuild-db", token=token)
print("Base réinitialisée")

with open(COLLECTION, encoding="utf-8") as file:
    collection = json.load(file)

for folder in collection["item"][1:3]:
    for item in folder["item"]:
        request = item["request"]
        path = "/" + "/".join(request["url"]["path"])
        body = json.loads(request["body"]["raw"])
        call(request["method"], path, body, token)
        print("OK :", item["name"])

print(call("GET", "/quiz-info")[:80], "...")