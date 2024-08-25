# TACT Compilation Report
Contract: SimpleNFTMaster
BOC Size: 1641 bytes

# Types
Total Types: 17

## StateInit
TLB: `_ code:^cell data:^cell = StateInit`
Signature: `StateInit{code:^cell,data:^cell}`

## Context
TLB: `_ bounced:bool sender:address value:int257 raw:^slice = Context`
Signature: `Context{bounced:bool,sender:address,value:int257,raw:^slice}`

## SendParameters
TLB: `_ bounce:bool to:address value:int257 mode:int257 body:Maybe ^cell code:Maybe ^cell data:Maybe ^cell = SendParameters`
Signature: `SendParameters{bounce:bool,to:address,value:int257,mode:int257,body:Maybe ^cell,code:Maybe ^cell,data:Maybe ^cell}`

## Deploy
TLB: `deploy#946a98b6 queryId:uint64 = Deploy`
Signature: `Deploy{queryId:uint64}`

## DeployOk
TLB: `deploy_ok#aff90f57 queryId:uint64 = DeployOk`
Signature: `DeployOk{queryId:uint64}`

## FactoryDeploy
TLB: `factory_deploy#6d0ff13b queryId:uint64 cashback:address = FactoryDeploy`
Signature: `FactoryDeploy{queryId:uint64,cashback:address}`

## ChangeOwner
TLB: `change_owner#819dbe99 queryId:uint64 newOwner:address = ChangeOwner`
Signature: `ChangeOwner{queryId:uint64,newOwner:address}`

## ChangeOwnerOk
TLB: `change_owner_ok#327b2b4a queryId:uint64 newOwner:address = ChangeOwnerOk`
Signature: `ChangeOwnerOk{queryId:uint64,newOwner:address}`

## NftCollectionData
TLB: `_ owner:address itemPrice:int257 mintLimit:int257 saleable:bool editable:bool title:^string image:^string metadata:^string = NftCollectionData`
Signature: `NftCollectionData{owner:address,itemPrice:int257,mintLimit:int257,saleable:bool,editable:bool,title:^string,image:^string,metadata:^string}`

## NftCollectionDataWithIndex
TLB: `_ collection_index:int257 owner:address itemPrice:int257 mintLimit:int257 saleable:bool editable:bool title:^string image:^string metadata:^string = NftCollectionDataWithIndex`
Signature: `NftCollectionDataWithIndex{collection_index:int257,owner:address,itemPrice:int257,mintLimit:int257,saleable:bool,editable:bool,title:^string,image:^string,metadata:^string}`

## NftItemData
TLB: `_ owner:address collection_address:address item_index:int257 individual_content:^cell = NftItemData`
Signature: `NftItemData{owner:address,collection_address:address,item_index:int257,individual_content:^cell}`

## TransferOwner
TLB: `transfer_owner#31d628f0 new_owner:address = TransferOwner`
Signature: `TransferOwner{new_owner:address}`

## Withdraw
TLB: `withdraw#ede3a95b address:address = Withdraw`
Signature: `Withdraw{address:address}`

## CollectionMintMsg
TLB: `collection_mint_msg#da292446 owner:address itemPrice:int257 mintLimit:int257 saleable:bool editable:bool title:^string image:^string metadata:^string = CollectionMintMsg`
Signature: `CollectionMintMsg{owner:address,itemPrice:int257,mintLimit:int257,saleable:bool,editable:bool,title:^string,image:^string,metadata:^string}`

## Transfer
TLB: `transfer#5e19f431 query_id:uint64 new_owner:address = Transfer`
Signature: `Transfer{query_id:uint64,new_owner:address}`

## CollectionData
TLB: `_ next_item_index:int257 owner_address:address = CollectionData`
Signature: `CollectionData{next_item_index:int257,owner_address:address}`

## ItemData
TLB: `_ owner:address collection_address:address item_index:int257 individual_content:^cell = ItemData`
Signature: `ItemData{owner:address,collection_address:address,item_index:int257,individual_content:^cell}`

# Get Methods
Total Get Methods: 6

## getNftCollectionInit
Argument: master
Argument: collection_index
Argument: owner
Argument: itemPrice
Argument: mintLimit
Argument: saleable
Argument: editable
Argument: title
Argument: image
Argument: metadata

## get_creation_cost

## get_collection_address
Argument: collection_index
Argument: owner
Argument: itemPrice
Argument: mintLimit
Argument: saleable
Argument: editable
Argument: title
Argument: image
Argument: metadata

## get_next_collection_index

## balance

## owner

# Error Codes
2: Stack underflow
3: Stack overflow
4: Integer overflow
5: Integer out of expected range
6: Invalid opcode
7: Type check error
8: Cell overflow
9: Cell underflow
10: Dictionary error
13: Out of gas error
32: Method ID not found
34: Action is invalid or not supported
37: Not enough TON
38: Not enough extra-currencies
128: Null reference exception
129: Invalid serialization prefix
130: Invalid incoming message
131: Constraints error
132: Access denied
133: Contract stopped
134: Invalid argument
135: Code of a contract was not found
136: Invalid address
137: Masterchain support is not enabled for this contract
1139: NFT creation underpriced
3220: Token is not available to transfer
16095: non-sequential Collections
17188: Collection mint underpriced
57324: Mint limit reached
62742: non-sequential NFTs

# Trait Inheritance Diagram

```mermaid
graph TD
SimpleNFTMaster
SimpleNFTMaster --> BaseTrait
SimpleNFTMaster --> Deployable
Deployable --> BaseTrait
SimpleNFTMaster --> Ownable
Ownable --> BaseTrait
```

# Contract Dependency Diagram

```mermaid
graph TD
SimpleNFTMaster
SimpleNFTMaster --> SimpleNFTCollection
SimpleNFTCollection --> SimpleNFTItem
SimpleNFTMaster --> SimpleNFTItem
```