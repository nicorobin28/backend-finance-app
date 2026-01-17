# User API Spec

## Register User API

Endpoint : POST /api/users

Request Body :

```json
{
  "name": "Askar Prayogo",
  "email": "prayogoaskar@gmail.com",
  "password": "askar123"
}
```

Response Body Success :

```json
{
  "data": {
    "username": "askar",
    "name": "Askar Prayogo"
  }
}
```

Response Body Error :

```json
{
  "errors": "Username already registered"
}
```

## Login User API

Endpoint : POST /api/users/login

Request Body :

```json
{
  "username": "askar",
  "password": "askar123"
}
```

Response Body Success :

```json
{
  "data": {
    "token": "unique-token"
  }
}
```

Response Body Error :

```json
{
  "errors": "Username Or Password Wrong"
}
```

## Update User API

Endpoint : PATCH /api/users/current

Headers :

- Authorization : token

Request Body :

```json
{
  "name": "Askar Prayogo Lagi", // Optional
  "password": "new password" // Optional
}
```

Response Body Success :

```json
{
  "data": {
    "username": "askar",
    "name": "Askar Prayogo lagi"
  }
}
```

Response Body Error :

```json
{
  "errors": "name length max 100"
}
```

## Get User API

Endpoint : GET /api/users/current

Headers :

- Authorization : token

Response Body Success :

```json
{
  "data": {
    "username": "askar",
    "name": "Askar Prayogo"
  }
}
```

Response Body Error :

```json
{
  "errors": "Unauthorized"
}
```

## Logout User API

Endpoint : DELETE /api/users/logout

Response Body :

```json
{
  "data": "OK"
}
```

Response Body Error :

```json
{
  "errors": "Unauthorized"
}
```
