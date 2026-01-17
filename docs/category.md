# Category API Spec

## Create Category API

Endpoint : POST /api/category

Headers :

- Authorization : token

Request Body :

```json
{
  "name": "Gaji"
}
```

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "name": "Gaji"
  }
}
```

Response Body Error :

```json
{
  "errors": "name must have value"
}
```

## Update Category API

Endpoint : PUT /api/category/:id

Headers :

- Authorization : token

Request Body :

```json
{
  "name": "Gaji"
}
```

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "name": "Gaji"
  }
}
```

Response Body Error :

```json
{
  "errors": "name must have value"
}
```

## Get Category API

Endpoint : GET /api/category

Headers :

- Authorization : token

Response Body Success :

```json
{
  "data": [
    {
      "id": 1,
      "name": "Gaji"
    },
    {
      "id": 2,
      "name": "Cicilan"
    }
  ]
}
```

Response Body Error :

```json
{
  "errors": "Unauthorized"
}
```

## Remove Category API

Endpoint : DELETE /api/category/:id

Headers :

- Authorization : token

Response Body Success :

```json
{
  "data": "OK"
}
```

Response Body Error :

```json
{
  "errors": "Category is not found"
}
```
