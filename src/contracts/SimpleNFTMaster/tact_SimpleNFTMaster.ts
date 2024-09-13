import { 
    Cell,
    Slice, 
    Address, 
    Builder, 
    beginCell, 
    ComputeError, 
    TupleItem, 
    TupleReader, 
    Dictionary, 
    contractAddress, 
    ContractProvider, 
    Sender, 
    Contract, 
    ContractABI, 
    ABIType,
    ABIGetter,
    ABIReceiver,
    TupleBuilder,
    DictionaryValue
} from '@ton/core';

export type StateInit = {
    $$type: 'StateInit';
    code: Cell;
    data: Cell;
}

export function storeStateInit(src: StateInit) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeRef(src.code);
        b_0.storeRef(src.data);
    };
}

export function loadStateInit(slice: Slice) {
    let sc_0 = slice;
    let _code = sc_0.loadRef();
    let _data = sc_0.loadRef();
    return { $$type: 'StateInit' as const, code: _code, data: _data };
}

function loadTupleStateInit(source: TupleReader) {
    let _code = source.readCell();
    let _data = source.readCell();
    return { $$type: 'StateInit' as const, code: _code, data: _data };
}

function storeTupleStateInit(source: StateInit) {
    let builder = new TupleBuilder();
    builder.writeCell(source.code);
    builder.writeCell(source.data);
    return builder.build();
}

function dictValueParserStateInit(): DictionaryValue<StateInit> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeStateInit(src)).endCell());
        },
        parse: (src) => {
            return loadStateInit(src.loadRef().beginParse());
        }
    }
}

export type Context = {
    $$type: 'Context';
    bounced: boolean;
    sender: Address;
    value: bigint;
    raw: Slice;
}

export function storeContext(src: Context) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeBit(src.bounced);
        b_0.storeAddress(src.sender);
        b_0.storeInt(src.value, 257);
        b_0.storeRef(src.raw.asCell());
    };
}

export function loadContext(slice: Slice) {
    let sc_0 = slice;
    let _bounced = sc_0.loadBit();
    let _sender = sc_0.loadAddress();
    let _value = sc_0.loadIntBig(257);
    let _raw = sc_0.loadRef().asSlice();
    return { $$type: 'Context' as const, bounced: _bounced, sender: _sender, value: _value, raw: _raw };
}

function loadTupleContext(source: TupleReader) {
    let _bounced = source.readBoolean();
    let _sender = source.readAddress();
    let _value = source.readBigNumber();
    let _raw = source.readCell().asSlice();
    return { $$type: 'Context' as const, bounced: _bounced, sender: _sender, value: _value, raw: _raw };
}

function storeTupleContext(source: Context) {
    let builder = new TupleBuilder();
    builder.writeBoolean(source.bounced);
    builder.writeAddress(source.sender);
    builder.writeNumber(source.value);
    builder.writeSlice(source.raw.asCell());
    return builder.build();
}

function dictValueParserContext(): DictionaryValue<Context> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeContext(src)).endCell());
        },
        parse: (src) => {
            return loadContext(src.loadRef().beginParse());
        }
    }
}

export type SendParameters = {
    $$type: 'SendParameters';
    bounce: boolean;
    to: Address;
    value: bigint;
    mode: bigint;
    body: Cell | null;
    code: Cell | null;
    data: Cell | null;
}

export function storeSendParameters(src: SendParameters) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeBit(src.bounce);
        b_0.storeAddress(src.to);
        b_0.storeInt(src.value, 257);
        b_0.storeInt(src.mode, 257);
        if (src.body !== null && src.body !== undefined) { b_0.storeBit(true).storeRef(src.body); } else { b_0.storeBit(false); }
        if (src.code !== null && src.code !== undefined) { b_0.storeBit(true).storeRef(src.code); } else { b_0.storeBit(false); }
        if (src.data !== null && src.data !== undefined) { b_0.storeBit(true).storeRef(src.data); } else { b_0.storeBit(false); }
    };
}

export function loadSendParameters(slice: Slice) {
    let sc_0 = slice;
    let _bounce = sc_0.loadBit();
    let _to = sc_0.loadAddress();
    let _value = sc_0.loadIntBig(257);
    let _mode = sc_0.loadIntBig(257);
    let _body = sc_0.loadBit() ? sc_0.loadRef() : null;
    let _code = sc_0.loadBit() ? sc_0.loadRef() : null;
    let _data = sc_0.loadBit() ? sc_0.loadRef() : null;
    return { $$type: 'SendParameters' as const, bounce: _bounce, to: _to, value: _value, mode: _mode, body: _body, code: _code, data: _data };
}

function loadTupleSendParameters(source: TupleReader) {
    let _bounce = source.readBoolean();
    let _to = source.readAddress();
    let _value = source.readBigNumber();
    let _mode = source.readBigNumber();
    let _body = source.readCellOpt();
    let _code = source.readCellOpt();
    let _data = source.readCellOpt();
    return { $$type: 'SendParameters' as const, bounce: _bounce, to: _to, value: _value, mode: _mode, body: _body, code: _code, data: _data };
}

function storeTupleSendParameters(source: SendParameters) {
    let builder = new TupleBuilder();
    builder.writeBoolean(source.bounce);
    builder.writeAddress(source.to);
    builder.writeNumber(source.value);
    builder.writeNumber(source.mode);
    builder.writeCell(source.body);
    builder.writeCell(source.code);
    builder.writeCell(source.data);
    return builder.build();
}

function dictValueParserSendParameters(): DictionaryValue<SendParameters> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeSendParameters(src)).endCell());
        },
        parse: (src) => {
            return loadSendParameters(src.loadRef().beginParse());
        }
    }
}

export type Deploy = {
    $$type: 'Deploy';
    queryId: bigint;
}

export function storeDeploy(src: Deploy) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(2490013878, 32);
        b_0.storeUint(src.queryId, 64);
    };
}

export function loadDeploy(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 2490013878) { throw Error('Invalid prefix'); }
    let _queryId = sc_0.loadUintBig(64);
    return { $$type: 'Deploy' as const, queryId: _queryId };
}

function loadTupleDeploy(source: TupleReader) {
    let _queryId = source.readBigNumber();
    return { $$type: 'Deploy' as const, queryId: _queryId };
}

function storeTupleDeploy(source: Deploy) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.queryId);
    return builder.build();
}

function dictValueParserDeploy(): DictionaryValue<Deploy> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeDeploy(src)).endCell());
        },
        parse: (src) => {
            return loadDeploy(src.loadRef().beginParse());
        }
    }
}

export type DeployOk = {
    $$type: 'DeployOk';
    queryId: bigint;
}

export function storeDeployOk(src: DeployOk) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(2952335191, 32);
        b_0.storeUint(src.queryId, 64);
    };
}

export function loadDeployOk(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 2952335191) { throw Error('Invalid prefix'); }
    let _queryId = sc_0.loadUintBig(64);
    return { $$type: 'DeployOk' as const, queryId: _queryId };
}

function loadTupleDeployOk(source: TupleReader) {
    let _queryId = source.readBigNumber();
    return { $$type: 'DeployOk' as const, queryId: _queryId };
}

function storeTupleDeployOk(source: DeployOk) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.queryId);
    return builder.build();
}

function dictValueParserDeployOk(): DictionaryValue<DeployOk> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeDeployOk(src)).endCell());
        },
        parse: (src) => {
            return loadDeployOk(src.loadRef().beginParse());
        }
    }
}

export type FactoryDeploy = {
    $$type: 'FactoryDeploy';
    queryId: bigint;
    cashback: Address;
}

export function storeFactoryDeploy(src: FactoryDeploy) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(1829761339, 32);
        b_0.storeUint(src.queryId, 64);
        b_0.storeAddress(src.cashback);
    };
}

export function loadFactoryDeploy(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 1829761339) { throw Error('Invalid prefix'); }
    let _queryId = sc_0.loadUintBig(64);
    let _cashback = sc_0.loadAddress();
    return { $$type: 'FactoryDeploy' as const, queryId: _queryId, cashback: _cashback };
}

function loadTupleFactoryDeploy(source: TupleReader) {
    let _queryId = source.readBigNumber();
    let _cashback = source.readAddress();
    return { $$type: 'FactoryDeploy' as const, queryId: _queryId, cashback: _cashback };
}

function storeTupleFactoryDeploy(source: FactoryDeploy) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.queryId);
    builder.writeAddress(source.cashback);
    return builder.build();
}

function dictValueParserFactoryDeploy(): DictionaryValue<FactoryDeploy> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeFactoryDeploy(src)).endCell());
        },
        parse: (src) => {
            return loadFactoryDeploy(src.loadRef().beginParse());
        }
    }
}

export type ChangeOwner = {
    $$type: 'ChangeOwner';
    queryId: bigint;
    newOwner: Address;
}

export function storeChangeOwner(src: ChangeOwner) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(2174598809, 32);
        b_0.storeUint(src.queryId, 64);
        b_0.storeAddress(src.newOwner);
    };
}

export function loadChangeOwner(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 2174598809) { throw Error('Invalid prefix'); }
    let _queryId = sc_0.loadUintBig(64);
    let _newOwner = sc_0.loadAddress();
    return { $$type: 'ChangeOwner' as const, queryId: _queryId, newOwner: _newOwner };
}

function loadTupleChangeOwner(source: TupleReader) {
    let _queryId = source.readBigNumber();
    let _newOwner = source.readAddress();
    return { $$type: 'ChangeOwner' as const, queryId: _queryId, newOwner: _newOwner };
}

function storeTupleChangeOwner(source: ChangeOwner) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.queryId);
    builder.writeAddress(source.newOwner);
    return builder.build();
}

function dictValueParserChangeOwner(): DictionaryValue<ChangeOwner> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeChangeOwner(src)).endCell());
        },
        parse: (src) => {
            return loadChangeOwner(src.loadRef().beginParse());
        }
    }
}

export type ChangeOwnerOk = {
    $$type: 'ChangeOwnerOk';
    queryId: bigint;
    newOwner: Address;
}

export function storeChangeOwnerOk(src: ChangeOwnerOk) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(846932810, 32);
        b_0.storeUint(src.queryId, 64);
        b_0.storeAddress(src.newOwner);
    };
}

export function loadChangeOwnerOk(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 846932810) { throw Error('Invalid prefix'); }
    let _queryId = sc_0.loadUintBig(64);
    let _newOwner = sc_0.loadAddress();
    return { $$type: 'ChangeOwnerOk' as const, queryId: _queryId, newOwner: _newOwner };
}

function loadTupleChangeOwnerOk(source: TupleReader) {
    let _queryId = source.readBigNumber();
    let _newOwner = source.readAddress();
    return { $$type: 'ChangeOwnerOk' as const, queryId: _queryId, newOwner: _newOwner };
}

function storeTupleChangeOwnerOk(source: ChangeOwnerOk) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.queryId);
    builder.writeAddress(source.newOwner);
    return builder.build();
}

function dictValueParserChangeOwnerOk(): DictionaryValue<ChangeOwnerOk> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeChangeOwnerOk(src)).endCell());
        },
        parse: (src) => {
            return loadChangeOwnerOk(src.loadRef().beginParse());
        }
    }
}

export type NftCollectionData = {
    $$type: 'NftCollectionData';
    owner: Address;
    itemPrice: bigint;
    mintLimit: bigint;
    saleable: boolean;
    editable: boolean;
    title: string;
    image: string;
    metadata: string;
}

export function storeNftCollectionData(src: NftCollectionData) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeAddress(src.owner);
        b_0.storeInt(src.itemPrice, 257);
        b_0.storeInt(src.mintLimit, 257);
        b_0.storeBit(src.saleable);
        b_0.storeBit(src.editable);
        b_0.storeStringRefTail(src.title);
        b_0.storeStringRefTail(src.image);
        b_0.storeStringRefTail(src.metadata);
    };
}

export function loadNftCollectionData(slice: Slice) {
    let sc_0 = slice;
    let _owner = sc_0.loadAddress();
    let _itemPrice = sc_0.loadIntBig(257);
    let _mintLimit = sc_0.loadIntBig(257);
    let _saleable = sc_0.loadBit();
    let _editable = sc_0.loadBit();
    let _title = sc_0.loadStringRefTail();
    let _image = sc_0.loadStringRefTail();
    let _metadata = sc_0.loadStringRefTail();
    return { $$type: 'NftCollectionData' as const, owner: _owner, itemPrice: _itemPrice, mintLimit: _mintLimit, saleable: _saleable, editable: _editable, title: _title, image: _image, metadata: _metadata };
}

function loadTupleNftCollectionData(source: TupleReader) {
    let _owner = source.readAddress();
    let _itemPrice = source.readBigNumber();
    let _mintLimit = source.readBigNumber();
    let _saleable = source.readBoolean();
    let _editable = source.readBoolean();
    let _title = source.readString();
    let _image = source.readString();
    let _metadata = source.readString();
    return { $$type: 'NftCollectionData' as const, owner: _owner, itemPrice: _itemPrice, mintLimit: _mintLimit, saleable: _saleable, editable: _editable, title: _title, image: _image, metadata: _metadata };
}

function storeTupleNftCollectionData(source: NftCollectionData) {
    let builder = new TupleBuilder();
    builder.writeAddress(source.owner);
    builder.writeNumber(source.itemPrice);
    builder.writeNumber(source.mintLimit);
    builder.writeBoolean(source.saleable);
    builder.writeBoolean(source.editable);
    builder.writeString(source.title);
    builder.writeString(source.image);
    builder.writeString(source.metadata);
    return builder.build();
}

function dictValueParserNftCollectionData(): DictionaryValue<NftCollectionData> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeNftCollectionData(src)).endCell());
        },
        parse: (src) => {
            return loadNftCollectionData(src.loadRef().beginParse());
        }
    }
}

export type NftCollectionDataWithIndex = {
    $$type: 'NftCollectionDataWithIndex';
    collection_index: bigint;
    owner: Address;
    itemPrice: bigint;
    mintLimit: bigint;
    saleable: boolean;
    editable: boolean;
    title: string;
    image: string;
    metadata: string;
}

export function storeNftCollectionDataWithIndex(src: NftCollectionDataWithIndex) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeInt(src.collection_index, 257);
        b_0.storeAddress(src.owner);
        b_0.storeInt(src.itemPrice, 257);
        let b_1 = new Builder();
        b_1.storeInt(src.mintLimit, 257);
        b_1.storeBit(src.saleable);
        b_1.storeBit(src.editable);
        b_1.storeStringRefTail(src.title);
        b_1.storeStringRefTail(src.image);
        b_1.storeStringRefTail(src.metadata);
        b_0.storeRef(b_1.endCell());
    };
}

export function loadNftCollectionDataWithIndex(slice: Slice) {
    let sc_0 = slice;
    let _collection_index = sc_0.loadIntBig(257);
    let _owner = sc_0.loadAddress();
    let _itemPrice = sc_0.loadIntBig(257);
    let sc_1 = sc_0.loadRef().beginParse();
    let _mintLimit = sc_1.loadIntBig(257);
    let _saleable = sc_1.loadBit();
    let _editable = sc_1.loadBit();
    let _title = sc_1.loadStringRefTail();
    let _image = sc_1.loadStringRefTail();
    let _metadata = sc_1.loadStringRefTail();
    return { $$type: 'NftCollectionDataWithIndex' as const, collection_index: _collection_index, owner: _owner, itemPrice: _itemPrice, mintLimit: _mintLimit, saleable: _saleable, editable: _editable, title: _title, image: _image, metadata: _metadata };
}

function loadTupleNftCollectionDataWithIndex(source: TupleReader) {
    let _collection_index = source.readBigNumber();
    let _owner = source.readAddress();
    let _itemPrice = source.readBigNumber();
    let _mintLimit = source.readBigNumber();
    let _saleable = source.readBoolean();
    let _editable = source.readBoolean();
    let _title = source.readString();
    let _image = source.readString();
    let _metadata = source.readString();
    return { $$type: 'NftCollectionDataWithIndex' as const, collection_index: _collection_index, owner: _owner, itemPrice: _itemPrice, mintLimit: _mintLimit, saleable: _saleable, editable: _editable, title: _title, image: _image, metadata: _metadata };
}

function storeTupleNftCollectionDataWithIndex(source: NftCollectionDataWithIndex) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.collection_index);
    builder.writeAddress(source.owner);
    builder.writeNumber(source.itemPrice);
    builder.writeNumber(source.mintLimit);
    builder.writeBoolean(source.saleable);
    builder.writeBoolean(source.editable);
    builder.writeString(source.title);
    builder.writeString(source.image);
    builder.writeString(source.metadata);
    return builder.build();
}

function dictValueParserNftCollectionDataWithIndex(): DictionaryValue<NftCollectionDataWithIndex> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeNftCollectionDataWithIndex(src)).endCell());
        },
        parse: (src) => {
            return loadNftCollectionDataWithIndex(src.loadRef().beginParse());
        }
    }
}

export type NftItemData = {
    $$type: 'NftItemData';
    owner: Address;
    collection_address: Address;
    item_index: bigint;
    individual_content: Cell;
}

export function storeNftItemData(src: NftItemData) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeAddress(src.owner);
        b_0.storeAddress(src.collection_address);
        b_0.storeInt(src.item_index, 257);
        b_0.storeRef(src.individual_content);
    };
}

export function loadNftItemData(slice: Slice) {
    let sc_0 = slice;
    let _owner = sc_0.loadAddress();
    let _collection_address = sc_0.loadAddress();
    let _item_index = sc_0.loadIntBig(257);
    let _individual_content = sc_0.loadRef();
    return { $$type: 'NftItemData' as const, owner: _owner, collection_address: _collection_address, item_index: _item_index, individual_content: _individual_content };
}

function loadTupleNftItemData(source: TupleReader) {
    let _owner = source.readAddress();
    let _collection_address = source.readAddress();
    let _item_index = source.readBigNumber();
    let _individual_content = source.readCell();
    return { $$type: 'NftItemData' as const, owner: _owner, collection_address: _collection_address, item_index: _item_index, individual_content: _individual_content };
}

function storeTupleNftItemData(source: NftItemData) {
    let builder = new TupleBuilder();
    builder.writeAddress(source.owner);
    builder.writeAddress(source.collection_address);
    builder.writeNumber(source.item_index);
    builder.writeCell(source.individual_content);
    return builder.build();
}

function dictValueParserNftItemData(): DictionaryValue<NftItemData> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeNftItemData(src)).endCell());
        },
        parse: (src) => {
            return loadNftItemData(src.loadRef().beginParse());
        }
    }
}

export type TransferOwner = {
    $$type: 'TransferOwner';
    new_owner: Address;
}

export function storeTransferOwner(src: TransferOwner) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(836118768, 32);
        b_0.storeAddress(src.new_owner);
    };
}

export function loadTransferOwner(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 836118768) { throw Error('Invalid prefix'); }
    let _new_owner = sc_0.loadAddress();
    return { $$type: 'TransferOwner' as const, new_owner: _new_owner };
}

function loadTupleTransferOwner(source: TupleReader) {
    let _new_owner = source.readAddress();
    return { $$type: 'TransferOwner' as const, new_owner: _new_owner };
}

function storeTupleTransferOwner(source: TransferOwner) {
    let builder = new TupleBuilder();
    builder.writeAddress(source.new_owner);
    return builder.build();
}

function dictValueParserTransferOwner(): DictionaryValue<TransferOwner> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeTransferOwner(src)).endCell());
        },
        parse: (src) => {
            return loadTransferOwner(src.loadRef().beginParse());
        }
    }
}

export type Withdraw = {
    $$type: 'Withdraw';
    address: Address;
}

export function storeWithdraw(src: Withdraw) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(3991120219, 32);
        b_0.storeAddress(src.address);
    };
}

export function loadWithdraw(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 3991120219) { throw Error('Invalid prefix'); }
    let _address = sc_0.loadAddress();
    return { $$type: 'Withdraw' as const, address: _address };
}

function loadTupleWithdraw(source: TupleReader) {
    let _address = source.readAddress();
    return { $$type: 'Withdraw' as const, address: _address };
}

function storeTupleWithdraw(source: Withdraw) {
    let builder = new TupleBuilder();
    builder.writeAddress(source.address);
    return builder.build();
}

function dictValueParserWithdraw(): DictionaryValue<Withdraw> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeWithdraw(src)).endCell());
        },
        parse: (src) => {
            return loadWithdraw(src.loadRef().beginParse());
        }
    }
}

export type CollectionMintMsg = {
    $$type: 'CollectionMintMsg';
    owner: Address;
    itemPrice: bigint;
    mintLimit: bigint;
    saleable: boolean;
    editable: boolean;
    title: string;
    image: string;
    metadata: string;
}

export function storeCollectionMintMsg(src: CollectionMintMsg) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(3660129350, 32);
        b_0.storeAddress(src.owner);
        b_0.storeInt(src.itemPrice, 257);
        b_0.storeInt(src.mintLimit, 257);
        b_0.storeBit(src.saleable);
        b_0.storeBit(src.editable);
        b_0.storeStringRefTail(src.title);
        b_0.storeStringRefTail(src.image);
        b_0.storeStringRefTail(src.metadata);
    };
}

export function loadCollectionMintMsg(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 3660129350) { throw Error('Invalid prefix'); }
    let _owner = sc_0.loadAddress();
    let _itemPrice = sc_0.loadIntBig(257);
    let _mintLimit = sc_0.loadIntBig(257);
    let _saleable = sc_0.loadBit();
    let _editable = sc_0.loadBit();
    let _title = sc_0.loadStringRefTail();
    let _image = sc_0.loadStringRefTail();
    let _metadata = sc_0.loadStringRefTail();
    return { $$type: 'CollectionMintMsg' as const, owner: _owner, itemPrice: _itemPrice, mintLimit: _mintLimit, saleable: _saleable, editable: _editable, title: _title, image: _image, metadata: _metadata };
}

function loadTupleCollectionMintMsg(source: TupleReader) {
    let _owner = source.readAddress();
    let _itemPrice = source.readBigNumber();
    let _mintLimit = source.readBigNumber();
    let _saleable = source.readBoolean();
    let _editable = source.readBoolean();
    let _title = source.readString();
    let _image = source.readString();
    let _metadata = source.readString();
    return { $$type: 'CollectionMintMsg' as const, owner: _owner, itemPrice: _itemPrice, mintLimit: _mintLimit, saleable: _saleable, editable: _editable, title: _title, image: _image, metadata: _metadata };
}

function storeTupleCollectionMintMsg(source: CollectionMintMsg) {
    let builder = new TupleBuilder();
    builder.writeAddress(source.owner);
    builder.writeNumber(source.itemPrice);
    builder.writeNumber(source.mintLimit);
    builder.writeBoolean(source.saleable);
    builder.writeBoolean(source.editable);
    builder.writeString(source.title);
    builder.writeString(source.image);
    builder.writeString(source.metadata);
    return builder.build();
}

function dictValueParserCollectionMintMsg(): DictionaryValue<CollectionMintMsg> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeCollectionMintMsg(src)).endCell());
        },
        parse: (src) => {
            return loadCollectionMintMsg(src.loadRef().beginParse());
        }
    }
}

export type Transfer = {
    $$type: 'Transfer';
    query_id: bigint;
    new_owner: Address;
}

export function storeTransfer(src: Transfer) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeUint(1578759217, 32);
        b_0.storeUint(src.query_id, 64);
        b_0.storeAddress(src.new_owner);
    };
}

export function loadTransfer(slice: Slice) {
    let sc_0 = slice;
    if (sc_0.loadUint(32) !== 1578759217) { throw Error('Invalid prefix'); }
    let _query_id = sc_0.loadUintBig(64);
    let _new_owner = sc_0.loadAddress();
    return { $$type: 'Transfer' as const, query_id: _query_id, new_owner: _new_owner };
}

function loadTupleTransfer(source: TupleReader) {
    let _query_id = source.readBigNumber();
    let _new_owner = source.readAddress();
    return { $$type: 'Transfer' as const, query_id: _query_id, new_owner: _new_owner };
}

function storeTupleTransfer(source: Transfer) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.query_id);
    builder.writeAddress(source.new_owner);
    return builder.build();
}

function dictValueParserTransfer(): DictionaryValue<Transfer> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeTransfer(src)).endCell());
        },
        parse: (src) => {
            return loadTransfer(src.loadRef().beginParse());
        }
    }
}

export type CollectionData = {
    $$type: 'CollectionData';
    next_item_index: bigint;
    owner_address: Address;
}

export function storeCollectionData(src: CollectionData) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeInt(src.next_item_index, 257);
        b_0.storeAddress(src.owner_address);
    };
}

export function loadCollectionData(slice: Slice) {
    let sc_0 = slice;
    let _next_item_index = sc_0.loadIntBig(257);
    let _owner_address = sc_0.loadAddress();
    return { $$type: 'CollectionData' as const, next_item_index: _next_item_index, owner_address: _owner_address };
}

function loadTupleCollectionData(source: TupleReader) {
    let _next_item_index = source.readBigNumber();
    let _owner_address = source.readAddress();
    return { $$type: 'CollectionData' as const, next_item_index: _next_item_index, owner_address: _owner_address };
}

function storeTupleCollectionData(source: CollectionData) {
    let builder = new TupleBuilder();
    builder.writeNumber(source.next_item_index);
    builder.writeAddress(source.owner_address);
    return builder.build();
}

function dictValueParserCollectionData(): DictionaryValue<CollectionData> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeCollectionData(src)).endCell());
        },
        parse: (src) => {
            return loadCollectionData(src.loadRef().beginParse());
        }
    }
}

export type ItemData = {
    $$type: 'ItemData';
    owner: Address;
    collection_address: Address;
    item_index: bigint;
    individual_content: Cell;
}

export function storeItemData(src: ItemData) {
    return (builder: Builder) => {
        let b_0 = builder;
        b_0.storeAddress(src.owner);
        b_0.storeAddress(src.collection_address);
        b_0.storeInt(src.item_index, 257);
        b_0.storeRef(src.individual_content);
    };
}

export function loadItemData(slice: Slice) {
    let sc_0 = slice;
    let _owner = sc_0.loadAddress();
    let _collection_address = sc_0.loadAddress();
    let _item_index = sc_0.loadIntBig(257);
    let _individual_content = sc_0.loadRef();
    return { $$type: 'ItemData' as const, owner: _owner, collection_address: _collection_address, item_index: _item_index, individual_content: _individual_content };
}

function loadTupleItemData(source: TupleReader) {
    let _owner = source.readAddress();
    let _collection_address = source.readAddress();
    let _item_index = source.readBigNumber();
    let _individual_content = source.readCell();
    return { $$type: 'ItemData' as const, owner: _owner, collection_address: _collection_address, item_index: _item_index, individual_content: _individual_content };
}

function storeTupleItemData(source: ItemData) {
    let builder = new TupleBuilder();
    builder.writeAddress(source.owner);
    builder.writeAddress(source.collection_address);
    builder.writeNumber(source.item_index);
    builder.writeCell(source.individual_content);
    return builder.build();
}

function dictValueParserItemData(): DictionaryValue<ItemData> {
    return {
        serialize: (src, builder) => {
            builder.storeRef(beginCell().store(storeItemData(src)).endCell());
        },
        parse: (src) => {
            return loadItemData(src.loadRef().beginParse());
        }
    }
}

 type SimpleNFTMaster_init_args = {
    $$type: 'SimpleNFTMaster_init_args';
}

function initSimpleNFTMaster_init_args(src: SimpleNFTMaster_init_args) {
    return (builder: Builder) => {
        let b_0 = builder;
    };
}

async function SimpleNFTMaster_init() {
    const __code = Cell.fromBase64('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');
    const __system = Cell.fromBase64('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');
    let builder = beginCell();
    builder.storeRef(__system);
    builder.storeUint(0, 1);
    initSimpleNFTMaster_init_args({ $$type: 'SimpleNFTMaster_init_args' })(builder);
    const __data = builder.endCell();
    return { code: __code, data: __data };
}

const SimpleNFTMaster_errors: { [key: number]: { message: string } } = {
    2: { message: `Stack underflow` },
    3: { message: `Stack overflow` },
    4: { message: `Integer overflow` },
    5: { message: `Integer out of expected range` },
    6: { message: `Invalid opcode` },
    7: { message: `Type check error` },
    8: { message: `Cell overflow` },
    9: { message: `Cell underflow` },
    10: { message: `Dictionary error` },
    13: { message: `Out of gas error` },
    32: { message: `Method ID not found` },
    34: { message: `Action is invalid or not supported` },
    37: { message: `Not enough TON` },
    38: { message: `Not enough extra-currencies` },
    128: { message: `Null reference exception` },
    129: { message: `Invalid serialization prefix` },
    130: { message: `Invalid incoming message` },
    131: { message: `Constraints error` },
    132: { message: `Access denied` },
    133: { message: `Contract stopped` },
    134: { message: `Invalid argument` },
    135: { message: `Code of a contract was not found` },
    136: { message: `Invalid address` },
    137: { message: `Masterchain support is not enabled for this contract` },
    1139: { message: `NFT creation underpriced` },
    3220: { message: `Token is not available to transfer` },
    16095: { message: `non-sequential Collections` },
    17188: { message: `Collection mint underpriced` },
    57324: { message: `Mint limit reached` },
    62742: { message: `non-sequential NFTs` },
}

const SimpleNFTMaster_types: ABIType[] = [
    {"name":"StateInit","header":null,"fields":[{"name":"code","type":{"kind":"simple","type":"cell","optional":false}},{"name":"data","type":{"kind":"simple","type":"cell","optional":false}}]},
    {"name":"Context","header":null,"fields":[{"name":"bounced","type":{"kind":"simple","type":"bool","optional":false}},{"name":"sender","type":{"kind":"simple","type":"address","optional":false}},{"name":"value","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"raw","type":{"kind":"simple","type":"slice","optional":false}}]},
    {"name":"SendParameters","header":null,"fields":[{"name":"bounce","type":{"kind":"simple","type":"bool","optional":false}},{"name":"to","type":{"kind":"simple","type":"address","optional":false}},{"name":"value","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"mode","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"body","type":{"kind":"simple","type":"cell","optional":true}},{"name":"code","type":{"kind":"simple","type":"cell","optional":true}},{"name":"data","type":{"kind":"simple","type":"cell","optional":true}}]},
    {"name":"Deploy","header":2490013878,"fields":[{"name":"queryId","type":{"kind":"simple","type":"uint","optional":false,"format":64}}]},
    {"name":"DeployOk","header":2952335191,"fields":[{"name":"queryId","type":{"kind":"simple","type":"uint","optional":false,"format":64}}]},
    {"name":"FactoryDeploy","header":1829761339,"fields":[{"name":"queryId","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"cashback","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"ChangeOwner","header":2174598809,"fields":[{"name":"queryId","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"newOwner","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"ChangeOwnerOk","header":846932810,"fields":[{"name":"queryId","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"newOwner","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"NftCollectionData","header":null,"fields":[{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"itemPrice","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"mintLimit","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"saleable","type":{"kind":"simple","type":"bool","optional":false}},{"name":"editable","type":{"kind":"simple","type":"bool","optional":false}},{"name":"title","type":{"kind":"simple","type":"string","optional":false}},{"name":"image","type":{"kind":"simple","type":"string","optional":false}},{"name":"metadata","type":{"kind":"simple","type":"string","optional":false}}]},
    {"name":"NftCollectionDataWithIndex","header":null,"fields":[{"name":"collection_index","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"itemPrice","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"mintLimit","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"saleable","type":{"kind":"simple","type":"bool","optional":false}},{"name":"editable","type":{"kind":"simple","type":"bool","optional":false}},{"name":"title","type":{"kind":"simple","type":"string","optional":false}},{"name":"image","type":{"kind":"simple","type":"string","optional":false}},{"name":"metadata","type":{"kind":"simple","type":"string","optional":false}}]},
    {"name":"NftItemData","header":null,"fields":[{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"collection_address","type":{"kind":"simple","type":"address","optional":false}},{"name":"item_index","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"individual_content","type":{"kind":"simple","type":"cell","optional":false}}]},
    {"name":"TransferOwner","header":836118768,"fields":[{"name":"new_owner","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"Withdraw","header":3991120219,"fields":[{"name":"address","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"CollectionMintMsg","header":3660129350,"fields":[{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"itemPrice","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"mintLimit","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"saleable","type":{"kind":"simple","type":"bool","optional":false}},{"name":"editable","type":{"kind":"simple","type":"bool","optional":false}},{"name":"title","type":{"kind":"simple","type":"string","optional":false}},{"name":"image","type":{"kind":"simple","type":"string","optional":false}},{"name":"metadata","type":{"kind":"simple","type":"string","optional":false}}]},
    {"name":"Transfer","header":1578759217,"fields":[{"name":"query_id","type":{"kind":"simple","type":"uint","optional":false,"format":64}},{"name":"new_owner","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"CollectionData","header":null,"fields":[{"name":"next_item_index","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"owner_address","type":{"kind":"simple","type":"address","optional":false}}]},
    {"name":"ItemData","header":null,"fields":[{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"collection_address","type":{"kind":"simple","type":"address","optional":false}},{"name":"item_index","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"individual_content","type":{"kind":"simple","type":"cell","optional":false}}]},
]

const SimpleNFTMaster_getters: ABIGetter[] = [
    {"name":"getNftCollectionInit","arguments":[{"name":"master","type":{"kind":"simple","type":"address","optional":false}},{"name":"collection_index","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"itemPrice","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"mintLimit","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"saleable","type":{"kind":"simple","type":"bool","optional":false}},{"name":"editable","type":{"kind":"simple","type":"bool","optional":false}},{"name":"title","type":{"kind":"simple","type":"string","optional":false}},{"name":"image","type":{"kind":"simple","type":"string","optional":false}},{"name":"metadata","type":{"kind":"simple","type":"string","optional":false}}],"returnType":{"kind":"simple","type":"StateInit","optional":false}},
    {"name":"get_creation_cost","arguments":[],"returnType":{"kind":"simple","type":"int","optional":false,"format":257}},
    {"name":"get_collection_address","arguments":[{"name":"collection_index","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"owner","type":{"kind":"simple","type":"address","optional":false}},{"name":"itemPrice","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"mintLimit","type":{"kind":"simple","type":"int","optional":false,"format":257}},{"name":"saleable","type":{"kind":"simple","type":"bool","optional":false}},{"name":"editable","type":{"kind":"simple","type":"bool","optional":false}},{"name":"title","type":{"kind":"simple","type":"string","optional":false}},{"name":"image","type":{"kind":"simple","type":"string","optional":false}},{"name":"metadata","type":{"kind":"simple","type":"string","optional":false}}],"returnType":{"kind":"simple","type":"address","optional":false}},
    {"name":"get_next_collection_index","arguments":[],"returnType":{"kind":"simple","type":"int","optional":false,"format":257}},
    {"name":"balance","arguments":[],"returnType":{"kind":"simple","type":"string","optional":false}},
    {"name":"owner","arguments":[],"returnType":{"kind":"simple","type":"address","optional":false}},
]

export const SimpleNFTMaster_getterMapping: { [key: string]: string } = {
    'getNftCollectionInit': 'getGetNftCollectionInit',
    'get_creation_cost': 'getGetCreationCost',
    'get_collection_address': 'getGetCollectionAddress',
    'get_next_collection_index': 'getGetNextCollectionIndex',
    'balance': 'getBalance',
    'owner': 'getOwner',
}

const SimpleNFTMaster_receivers: ABIReceiver[] = [
    {"receiver":"internal","message":{"kind":"typed","type":"CollectionMintMsg"}},
    {"receiver":"internal","message":{"kind":"typed","type":"TransferOwner"}},
    {"receiver":"internal","message":{"kind":"text","text":"deposit"}},
    {"receiver":"internal","message":{"kind":"text","text":"withdraw"}},
    {"receiver":"internal","message":{"kind":"typed","type":"Deploy"}},
]

export class SimpleNFTMaster implements Contract {
    
    static async init() {
        return await SimpleNFTMaster_init();
    }
    
    static async fromInit() {
        const init = await SimpleNFTMaster_init();
        const address = contractAddress(0, init);
        return new SimpleNFTMaster(address, init);
    }
    
    static fromAddress(address: Address) {
        return new SimpleNFTMaster(address);
    }
    
    readonly address: Address; 
    readonly init?: { code: Cell, data: Cell };
    readonly abi: ContractABI = {
        types:  SimpleNFTMaster_types,
        getters: SimpleNFTMaster_getters,
        receivers: SimpleNFTMaster_receivers,
        errors: SimpleNFTMaster_errors,
    };
    
    private constructor(address: Address, init?: { code: Cell, data: Cell }) {
        this.address = address;
        this.init = init;
    }
    
    async send(provider: ContractProvider, via: Sender, args: { value: bigint, bounce?: boolean| null | undefined }, message: CollectionMintMsg | TransferOwner | 'deposit' | 'withdraw' | Deploy) {
        
        let body: Cell | null = null;
        if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'CollectionMintMsg') {
            body = beginCell().store(storeCollectionMintMsg(message)).endCell();
        }
        if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'TransferOwner') {
            body = beginCell().store(storeTransferOwner(message)).endCell();
        }
        if (message === 'deposit') {
            body = beginCell().storeUint(0, 32).storeStringTail(message).endCell();
        }
        if (message === 'withdraw') {
            body = beginCell().storeUint(0, 32).storeStringTail(message).endCell();
        }
        if (message && typeof message === 'object' && !(message instanceof Slice) && message.$$type === 'Deploy') {
            body = beginCell().store(storeDeploy(message)).endCell();
        }
        if (body === null) { throw new Error('Invalid message type'); }
        
        await provider.internal(via, { ...args, body: body });
        
    }
    
    async getGetNftCollectionInit(provider: ContractProvider, master: Address, collection_index: bigint, owner: Address, itemPrice: bigint, mintLimit: bigint, saleable: boolean, editable: boolean, title: string, image: string, metadata: string) {
        let builder = new TupleBuilder();
        builder.writeAddress(master);
        builder.writeNumber(collection_index);
        builder.writeAddress(owner);
        builder.writeNumber(itemPrice);
        builder.writeNumber(mintLimit);
        builder.writeBoolean(saleable);
        builder.writeBoolean(editable);
        builder.writeString(title);
        builder.writeString(image);
        builder.writeString(metadata);
        let source = (await provider.get('getNftCollectionInit', builder.build())).stack;
        const result = loadTupleStateInit(source.readTuple());
        return result;
    }
    
    async getGetCreationCost(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('get_creation_cost', builder.build())).stack;
        let result = source.readBigNumber();
        return result;
    }
    
    async getGetCollectionAddress(provider: ContractProvider, collection_index: bigint, owner: Address, itemPrice: bigint, mintLimit: bigint, saleable: boolean, editable: boolean, title: string, image: string, metadata: string) {
        let builder = new TupleBuilder();
        builder.writeNumber(collection_index);
        builder.writeAddress(owner);
        builder.writeNumber(itemPrice);
        builder.writeNumber(mintLimit);
        builder.writeBoolean(saleable);
        builder.writeBoolean(editable);
        builder.writeString(title);
        builder.writeString(image);
        builder.writeString(metadata);
        let source = (await provider.get('get_collection_address', builder.build())).stack;
        let result = source.readAddress();
        return result;
    }
    
    async getGetNextCollectionIndex(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('get_next_collection_index', builder.build())).stack;
        let result = source.readBigNumber();
        return result;
    }
    
    async getBalance(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('balance', builder.build())).stack;
        let result = source.readString();
        return result;
    }
    
    async getOwner(provider: ContractProvider) {
        let builder = new TupleBuilder();
        let source = (await provider.get('owner', builder.build())).stack;
        let result = source.readAddress();
        return result;
    }
    
}