# Transaction with a Voided Item

The following flow describes a transaction in which an item is added and then voided.

## Step 1: Start the transaction

**Method:** `PUT`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/{storeId}?createNew=true`

Set `createNew=true` and use the returned `TransactionId` in subsequent requests.

## Step 2: Sell an item

**Method:** `PUT`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/{storeId}/{transactionId}/lineItem/1?quantity=1&unitOfMeasureCode=EA`

Add item `1` with a gross amount of `120 GBP`.

## Step 3: Sell another item

**Method:** `PUT`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/{storeId}/{transactionId}/lineItem/3?quantity=1&unitOfMeasureCode=EA`

Add item `3`. The transaction balance becomes `132 GBP`.

## Step 4: Void the item

**Method:** `DELETE`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/{storeId}/{transactionId}/lineItem/1?quantity=1&unitOfMeasureCode=EA`

The response removes item `1` and updates the balance due to `12 GBP`.

## Step 5: Get the total

**Method:** `POST`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/{storeId}/{transactionId}/total`

Verify that the transaction contains only the remaining item and has a balance due of `12 GBP`.

## Step 6: Pay by EFT

**Method:** `POST`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/{storeId}/{transactionId}/payments/eps`

```json
{
  "EpsData": {
    "TransactionDate": "{{current_timestamp}}",
    "ProviderData": "*",
    "ProviderId": "1",
    "AuthorizationCode": "17144535",
    "ReferenceNumber": "000123",
    "MerchantNumber": "0171",
    "ExtendedData": {}
  },
  "TenderId": "MC",
  "Amount": { "Value": "12.00", "Currency": "GBP" }
}
```

A successful response sets the transaction status to `Finished` and the balance due to `0.00`.
