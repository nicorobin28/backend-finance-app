# Transaction API Spec

## Create Transaction API

Endpoint : POST /api/transactions

Headers :

- Authorization : token

Request Body :

```json
{
  "categoryId": 1,
  "type": "INCOME",
  "amount": 5000,
  "note": "Gaji bulan September"
}
```

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "categoryId": 1,
    "type": "INCOME",
    "amount": 5000000,
    "note": "Gaji bulan September"
  }
}
```

Response Body Error :

```json
{
  "errors": "Unauthorized"
}
```

## Get All Transaction

Endpoint : GET /api/transactions

Headers :

- Authorization : token

Query Params (Optional) :

- type : INCOME / EXPENSE
- categoryId : integer
- dateFrom : YYYY-MM-DD
- dateTo : YYYY-MM-DD

Response Body Success :

```json
{
  "data": [
    {
      "id": 1,
      "type": "INCOME",
      "amount": 5000,
      "note": "Gaji September",
      "category": {
        "id": 1,
        "name": "Gaji"
      }
    },
    {
      "id": 2,
      "type": "EXPENSE",
      "amount": 200,
      "note": "Makan siang",
      "category": {
        "id": 2,
        "name": "Makan"
      }
    }
  ]
}
```

## Get Detail Transaction API

Endpoint : GET /api/transactions/:id

Headers :

- Authorization : token

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "type": "INCOME",
    "amount": 5000,
    "note": "Gaji September",
    "categoryId": 1,
    "category": {
      "id": 1,
      "name": "Gaji",
      "type": "INCOME"
    }
  }
}
```

## Update Transaction API

Endpoint : PUT /api/transactions/:id

Headers :

- Authorization : token

Request Body:

```json
{
  "categoryId": 2,
  "type": "EXPENSE",
  "amount": 300,
  "note": "Beli kopi"
}
```

Response Body Success :

```json
{
  "data": {
    "id": 1,
    "categoryId": 2,
    "type": "EXPENSE",
    "amount": 30000,
    "note": "Beli kopi"
  }
}
```

Response Body Error :

```json
{
  "errors": "Unauthorized"
}
```

## Delete Transaction API

Endpoint : DELETE /api/transactions/:id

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
  "errors": "Unauthorized"
}
```
