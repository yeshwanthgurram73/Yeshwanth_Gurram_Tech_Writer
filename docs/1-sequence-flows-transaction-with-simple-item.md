# Transaction with a Simple Item

The following flow describes a transaction with a regular item without a loyalty card.

## Step 1: Start the transaction

**Method:** `PUT`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/{storeId}?createNew=true`

| Header/parameter | Value type | Required | Description |
|---|---|---|---|
| `Retailer` | string | Yes | Retailer name configured during installation. |
| `TouchPoint` | string | Yes | Touch point name, for example `MobileShopper`. |
| `R10SessionId` | string | Yes | Session ID returned by the StartUp response. |
| `storeId` | string | Yes | Retailer's business unit ID. |
| `createNew` | Boolean | No | Set to `true` to create a new transaction. |

## Step 2: Sell the item

**Method:** `PUT`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/{storeId}/{transactionId}/lineItem/1?quantity=1&unitOfMeasureCode=EA`

Add the item by ID and quantity. The response contains the line item and an updated balance due of `120 GBP`.

## Step 3: Get the total

**Method:** `POST`  
**Endpoint:** `/RetailGateway/api/selling/v1/saletransactions/{storeId}/{transactionId}/total`

Calculate the transaction total and verify that the balance due is `120 GBP`.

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
  "Amount": { "Value": "120.00", "Currency": "GBP" }
}
```

A successful response changes the transaction status to `Finished` and sets the balance due to `0.00`.
