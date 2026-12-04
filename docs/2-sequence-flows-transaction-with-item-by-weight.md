# Transaction with Items by Weight

The following flow describes a transaction with an item sold by weight.

## Step 1: Start the transaction

**Method:** `PUT`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/{storeId}?createNew=true`

Set `createNew=true` and use the returned `TransactionId` in subsequent requests.

## Step 2: Sell item by weight

**Method:** `PUT`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/{storeId}/{transactionId}/lineItem/22?quantity=1.5&unitOfMeasureCode=Kg`

This example sells 1.5 kilograms of item `22`. The response applies a `1.00 GBP` promotion, changes the gross amount to `10.48 GBP`, and leaves a balance due of `9.48 GBP`.

## Step 3: Get the total

**Method:** `POST`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/{storeId}/{transactionId}/total`

Verify the gross amount, savings, and balance due before payment.

## Step 4: Pay by EFT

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
  "Amount": { "Value": "10.48", "Currency": "GBP" }
}
```

A successful response sets the transaction status to `Finished` and the balance due to `0.00`.
