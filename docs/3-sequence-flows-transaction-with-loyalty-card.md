# Transaction with Loyalty Card and Promotion

The following flow describes a transaction with a loyalty card and a 10% promotion.

## Step 1: Start the transaction

**Method:** `PUT`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/{storeId}?createNew=true`

Set `createNew=true` and use the returned `TransactionId` in subsequent requests.

## Step 2: Add the loyalty card

**Method:** `PUT`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/{storeId}/{transactionId}/lineItem/0325412563258?quantity=1`

Scanning the loyalty card associates the customer ID with the transaction.

## Step 3: Sell an item

**Method:** `PUT`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/{storeId}/{transactionId}/lineItem/1204400107?quantity=1&unitOfMeasureCode=EA`

For this example, item `1204400107` has a gross amount of `100 GBP`. The loyalty promotion produces a `10 GBP` discount and a balance due of `90 GBP`.

## Step 4: Get the total

**Method:** `POST`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/1/{transactionId}/total`

Verify the gross amount, savings, and balance due after the loyalty promotion.

## Step 5: Pay by EFT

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
  "Amount": { "Value": "90.00", "Currency": "GBP" }
}
```

A successful response sets the transaction status to `Finished` and the balance due to `0.00`.
