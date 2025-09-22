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
  DictionaryValue,
} from "@ton/core";

export type StateInit = {
  $$type: "StateInit";
  code: Cell;
  data: Cell;
};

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
  return { $$type: "StateInit" as const, code: _code, data: _data };
}

function loadTupleStateInit(source: TupleReader) {
  let _code = source.readCell();
  let _data = source.readCell();
  return { $$type: "StateInit" as const, code: _code, data: _data };
}

function loadGetterTupleStateInit(source: TupleReader) {
  let _code = source.readCell();
  let _data = source.readCell();
  return { $$type: "StateInit" as const, code: _code, data: _data };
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
    parse: src => {
      return loadStateInit(src.loadRef().beginParse());
    },
  };
}

export type Context = {
  $$type: "Context";
  bounced: boolean;
  sender: Address;
  value: bigint;
  raw: Slice;
};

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
  return {
    $$type: "Context" as const,
    bounced: _bounced,
    sender: _sender,
    value: _value,
    raw: _raw,
  };
}

function loadTupleContext(source: TupleReader) {
  let _bounced = source.readBoolean();
  let _sender = source.readAddress();
  let _value = source.readBigNumber();
  let _raw = source.readCell().asSlice();
  return {
    $$type: "Context" as const,
    bounced: _bounced,
    sender: _sender,
    value: _value,
    raw: _raw,
  };
}

function loadGetterTupleContext(source: TupleReader) {
  let _bounced = source.readBoolean();
  let _sender = source.readAddress();
  let _value = source.readBigNumber();
  let _raw = source.readCell().asSlice();
  return {
    $$type: "Context" as const,
    bounced: _bounced,
    sender: _sender,
    value: _value,
    raw: _raw,
  };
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
    parse: src => {
      return loadContext(src.loadRef().beginParse());
    },
  };
}

export type SendParameters = {
  $$type: "SendParameters";
  bounce: boolean;
  to: Address;
  value: bigint;
  mode: bigint;
  body: Cell | null;
  code: Cell | null;
  data: Cell | null;
};

export function storeSendParameters(src: SendParameters) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeBit(src.bounce);
    b_0.storeAddress(src.to);
    b_0.storeInt(src.value, 257);
    b_0.storeInt(src.mode, 257);
    if (src.body !== null && src.body !== undefined) {
      b_0.storeBit(true).storeRef(src.body);
    } else {
      b_0.storeBit(false);
    }
    if (src.code !== null && src.code !== undefined) {
      b_0.storeBit(true).storeRef(src.code);
    } else {
      b_0.storeBit(false);
    }
    if (src.data !== null && src.data !== undefined) {
      b_0.storeBit(true).storeRef(src.data);
    } else {
      b_0.storeBit(false);
    }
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
  return {
    $$type: "SendParameters" as const,
    bounce: _bounce,
    to: _to,
    value: _value,
    mode: _mode,
    body: _body,
    code: _code,
    data: _data,
  };
}

function loadTupleSendParameters(source: TupleReader) {
  let _bounce = source.readBoolean();
  let _to = source.readAddress();
  let _value = source.readBigNumber();
  let _mode = source.readBigNumber();
  let _body = source.readCellOpt();
  let _code = source.readCellOpt();
  let _data = source.readCellOpt();
  return {
    $$type: "SendParameters" as const,
    bounce: _bounce,
    to: _to,
    value: _value,
    mode: _mode,
    body: _body,
    code: _code,
    data: _data,
  };
}

function loadGetterTupleSendParameters(source: TupleReader) {
  let _bounce = source.readBoolean();
  let _to = source.readAddress();
  let _value = source.readBigNumber();
  let _mode = source.readBigNumber();
  let _body = source.readCellOpt();
  let _code = source.readCellOpt();
  let _data = source.readCellOpt();
  return {
    $$type: "SendParameters" as const,
    bounce: _bounce,
    to: _to,
    value: _value,
    mode: _mode,
    body: _body,
    code: _code,
    data: _data,
  };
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
    parse: src => {
      return loadSendParameters(src.loadRef().beginParse());
    },
  };
}

export type Deploy = {
  $$type: "Deploy";
  queryId: bigint;
};

export function storeDeploy(src: Deploy) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeUint(2490013878, 32);
    b_0.storeUint(src.queryId, 64);
  };
}

export function loadDeploy(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 2490013878) {
    throw Error("Invalid prefix");
  }
  let _queryId = sc_0.loadUintBig(64);
  return { $$type: "Deploy" as const, queryId: _queryId };
}

function loadTupleDeploy(source: TupleReader) {
  let _queryId = source.readBigNumber();
  return { $$type: "Deploy" as const, queryId: _queryId };
}

function loadGetterTupleDeploy(source: TupleReader) {
  let _queryId = source.readBigNumber();
  return { $$type: "Deploy" as const, queryId: _queryId };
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
    parse: src => {
      return loadDeploy(src.loadRef().beginParse());
    },
  };
}

export type DeployOk = {
  $$type: "DeployOk";
  queryId: bigint;
};

export function storeDeployOk(src: DeployOk) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeUint(2952335191, 32);
    b_0.storeUint(src.queryId, 64);
  };
}

export function loadDeployOk(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 2952335191) {
    throw Error("Invalid prefix");
  }
  let _queryId = sc_0.loadUintBig(64);
  return { $$type: "DeployOk" as const, queryId: _queryId };
}

function loadTupleDeployOk(source: TupleReader) {
  let _queryId = source.readBigNumber();
  return { $$type: "DeployOk" as const, queryId: _queryId };
}

function loadGetterTupleDeployOk(source: TupleReader) {
  let _queryId = source.readBigNumber();
  return { $$type: "DeployOk" as const, queryId: _queryId };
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
    parse: src => {
      return loadDeployOk(src.loadRef().beginParse());
    },
  };
}

export type FactoryDeploy = {
  $$type: "FactoryDeploy";
  queryId: bigint;
  cashback: Address;
};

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
  if (sc_0.loadUint(32) !== 1829761339) {
    throw Error("Invalid prefix");
  }
  let _queryId = sc_0.loadUintBig(64);
  let _cashback = sc_0.loadAddress();
  return {
    $$type: "FactoryDeploy" as const,
    queryId: _queryId,
    cashback: _cashback,
  };
}

function loadTupleFactoryDeploy(source: TupleReader) {
  let _queryId = source.readBigNumber();
  let _cashback = source.readAddress();
  return {
    $$type: "FactoryDeploy" as const,
    queryId: _queryId,
    cashback: _cashback,
  };
}

function loadGetterTupleFactoryDeploy(source: TupleReader) {
  let _queryId = source.readBigNumber();
  let _cashback = source.readAddress();
  return {
    $$type: "FactoryDeploy" as const,
    queryId: _queryId,
    cashback: _cashback,
  };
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
    parse: src => {
      return loadFactoryDeploy(src.loadRef().beginParse());
    },
  };
}

export type SimpleNftCollection$Data = {
  $$type: "SimpleNftCollection$Data";
  next_item_index: bigint;
  collection_index: bigint;
  owner_address: Address | null;
  master_address: Address;
  royalty_params: RoyaltyParams | null;
  collection_content: Cell | null;
  individual_content_url: Cell | null;
  mint_limit: bigint;
  price: bigint;
  is_setup: boolean;
  is_sbt: bigint;
  mint_time_limit: bigint;
};

export function storeSimpleNftCollection$Data(src: SimpleNftCollection$Data) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeUint(src.next_item_index, 32);
    b_0.storeUint(src.collection_index, 32);
    b_0.storeAddress(src.owner_address);
    b_0.storeAddress(src.master_address);
    let b_1 = new Builder();
    if (src.royalty_params !== null && src.royalty_params !== undefined) {
      b_1.storeBit(true);
      b_1.store(storeRoyaltyParams(src.royalty_params));
    } else {
      b_1.storeBit(false);
    }
    if (
      src.collection_content !== null &&
      src.collection_content !== undefined
    ) {
      b_1.storeBit(true).storeRef(src.collection_content);
    } else {
      b_1.storeBit(false);
    }
    if (
      src.individual_content_url !== null &&
      src.individual_content_url !== undefined
    ) {
      b_1.storeBit(true).storeRef(src.individual_content_url);
    } else {
      b_1.storeBit(false);
    }
    let b_2 = new Builder();
    b_2.storeInt(src.mint_limit, 257);
    b_2.storeInt(src.price, 257);
    b_2.storeBit(src.is_setup);
    b_2.storeInt(src.is_sbt, 257);
    let b_3 = new Builder();
    b_3.storeInt(src.mint_time_limit, 257);
    b_2.storeRef(b_3.endCell());
    b_1.storeRef(b_2.endCell());
    b_0.storeRef(b_1.endCell());
  };
}

export function loadSimpleNftCollection$Data(slice: Slice) {
  let sc_0 = slice;
  let _next_item_index = sc_0.loadUintBig(32);
  let _collection_index = sc_0.loadUintBig(32);
  let _owner_address = sc_0.loadMaybeAddress();
  let _master_address = sc_0.loadAddress();
  let sc_1 = sc_0.loadRef().beginParse();
  let _royalty_params = sc_1.loadBit() ? loadRoyaltyParams(sc_1) : null;
  let _collection_content = sc_1.loadBit() ? sc_1.loadRef() : null;
  let _individual_content_url = sc_1.loadBit() ? sc_1.loadRef() : null;
  let sc_2 = sc_1.loadRef().beginParse();
  let _mint_limit = sc_2.loadIntBig(257);
  let _price = sc_2.loadIntBig(257);
  let _is_setup = sc_2.loadBit();
  let _is_sbt = sc_2.loadIntBig(257);
  let sc_3 = sc_2.loadRef().beginParse();
  let _mint_time_limit = sc_3.loadIntBig(257);
  return {
    $$type: "SimpleNftCollection$Data" as const,
    next_item_index: _next_item_index,
    collection_index: _collection_index,
    owner_address: _owner_address,
    master_address: _master_address,
    royalty_params: _royalty_params,
    collection_content: _collection_content,
    individual_content_url: _individual_content_url,
    mint_limit: _mint_limit,
    price: _price,
    is_setup: _is_setup,
    is_sbt: _is_sbt,
    mint_time_limit: _mint_time_limit,
  };
}

function loadTupleSimpleNftCollection$Data(source: TupleReader) {
  let _next_item_index = source.readBigNumber();
  let _collection_index = source.readBigNumber();
  let _owner_address = source.readAddressOpt();
  let _master_address = source.readAddress();
  const _royalty_params_p = source.readTupleOpt();
  const _royalty_params = _royalty_params_p
    ? loadTupleRoyaltyParams(_royalty_params_p)
    : null;
  let _collection_content = source.readCellOpt();
  let _individual_content_url = source.readCellOpt();
  let _mint_limit = source.readBigNumber();
  let _price = source.readBigNumber();
  let _is_setup = source.readBoolean();
  let _is_sbt = source.readBigNumber();
  let _mint_time_limit = source.readBigNumber();
  return {
    $$type: "SimpleNftCollection$Data" as const,
    next_item_index: _next_item_index,
    collection_index: _collection_index,
    owner_address: _owner_address,
    master_address: _master_address,
    royalty_params: _royalty_params,
    collection_content: _collection_content,
    individual_content_url: _individual_content_url,
    mint_limit: _mint_limit,
    price: _price,
    is_setup: _is_setup,
    is_sbt: _is_sbt,
    mint_time_limit: _mint_time_limit,
  };
}

function loadGetterTupleSimpleNftCollection$Data(source: TupleReader) {
  let _next_item_index = source.readBigNumber();
  let _collection_index = source.readBigNumber();
  let _owner_address = source.readAddressOpt();
  let _master_address = source.readAddress();
  const _royalty_params_p = source.readTupleOpt();
  const _royalty_params = _royalty_params_p
    ? loadTupleRoyaltyParams(_royalty_params_p)
    : null;
  let _collection_content = source.readCellOpt();
  let _individual_content_url = source.readCellOpt();
  let _mint_limit = source.readBigNumber();
  let _price = source.readBigNumber();
  let _is_setup = source.readBoolean();
  let _is_sbt = source.readBigNumber();
  let _mint_time_limit = source.readBigNumber();
  return {
    $$type: "SimpleNftCollection$Data" as const,
    next_item_index: _next_item_index,
    collection_index: _collection_index,
    owner_address: _owner_address,
    master_address: _master_address,
    royalty_params: _royalty_params,
    collection_content: _collection_content,
    individual_content_url: _individual_content_url,
    mint_limit: _mint_limit,
    price: _price,
    is_setup: _is_setup,
    is_sbt: _is_sbt,
    mint_time_limit: _mint_time_limit,
  };
}

function storeTupleSimpleNftCollection$Data(source: SimpleNftCollection$Data) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.next_item_index);
  builder.writeNumber(source.collection_index);
  builder.writeAddress(source.owner_address);
  builder.writeAddress(source.master_address);
  if (source.royalty_params !== null && source.royalty_params !== undefined) {
    builder.writeTuple(storeTupleRoyaltyParams(source.royalty_params));
  } else {
    builder.writeTuple(null);
  }
  builder.writeCell(source.collection_content);
  builder.writeCell(source.individual_content_url);
  builder.writeNumber(source.mint_limit);
  builder.writeNumber(source.price);
  builder.writeBoolean(source.is_setup);
  builder.writeNumber(source.is_sbt);
  builder.writeNumber(source.mint_time_limit);
  return builder.build();
}

function dictValueParserSimpleNftCollection$Data(): DictionaryValue<SimpleNftCollection$Data> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(
        beginCell().store(storeSimpleNftCollection$Data(src)).endCell()
      );
    },
    parse: src => {
      return loadSimpleNftCollection$Data(src.loadRef().beginParse());
    },
  };
}

export type LogEventMintRecord = {
  $$type: "LogEventMintRecord";
  minter: Address;
  item_id: bigint;
  generate_number: bigint;
};

export function storeLogEventMintRecord(src: LogEventMintRecord) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeUint(2743565669, 32);
    b_0.storeAddress(src.minter);
    b_0.storeInt(src.item_id, 257);
    b_0.storeInt(src.generate_number, 257);
  };
}

export function loadLogEventMintRecord(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 2743565669) {
    throw Error("Invalid prefix");
  }
  let _minter = sc_0.loadAddress();
  let _item_id = sc_0.loadIntBig(257);
  let _generate_number = sc_0.loadIntBig(257);
  return {
    $$type: "LogEventMintRecord" as const,
    minter: _minter,
    item_id: _item_id,
    generate_number: _generate_number,
  };
}

function loadTupleLogEventMintRecord(source: TupleReader) {
  let _minter = source.readAddress();
  let _item_id = source.readBigNumber();
  let _generate_number = source.readBigNumber();
  return {
    $$type: "LogEventMintRecord" as const,
    minter: _minter,
    item_id: _item_id,
    generate_number: _generate_number,
  };
}

function loadGetterTupleLogEventMintRecord(source: TupleReader) {
  let _minter = source.readAddress();
  let _item_id = source.readBigNumber();
  let _generate_number = source.readBigNumber();
  return {
    $$type: "LogEventMintRecord" as const,
    minter: _minter,
    item_id: _item_id,
    generate_number: _generate_number,
  };
}

function storeTupleLogEventMintRecord(source: LogEventMintRecord) {
  let builder = new TupleBuilder();
  builder.writeAddress(source.minter);
  builder.writeNumber(source.item_id);
  builder.writeNumber(source.generate_number);
  return builder.build();
}

function dictValueParserLogEventMintRecord(): DictionaryValue<LogEventMintRecord> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(
        beginCell().store(storeLogEventMintRecord(src)).endCell()
      );
    },
    parse: src => {
      return loadLogEventMintRecord(src.loadRef().beginParse());
    },
  };
}

export type GetRoyaltyParams = {
  $$type: "GetRoyaltyParams";
  query_id: bigint;
};

export function storeGetRoyaltyParams(src: GetRoyaltyParams) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeUint(1765620048, 32);
    b_0.storeUint(src.query_id, 64);
  };
}

export function loadGetRoyaltyParams(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 1765620048) {
    throw Error("Invalid prefix");
  }
  let _query_id = sc_0.loadUintBig(64);
  return { $$type: "GetRoyaltyParams" as const, query_id: _query_id };
}

function loadTupleGetRoyaltyParams(source: TupleReader) {
  let _query_id = source.readBigNumber();
  return { $$type: "GetRoyaltyParams" as const, query_id: _query_id };
}

function loadGetterTupleGetRoyaltyParams(source: TupleReader) {
  let _query_id = source.readBigNumber();
  return { $$type: "GetRoyaltyParams" as const, query_id: _query_id };
}

function storeTupleGetRoyaltyParams(source: GetRoyaltyParams) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.query_id);
  return builder.build();
}

function dictValueParserGetRoyaltyParams(): DictionaryValue<GetRoyaltyParams> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(beginCell().store(storeGetRoyaltyParams(src)).endCell());
    },
    parse: src => {
      return loadGetRoyaltyParams(src.loadRef().beginParse());
    },
  };
}

export type ReportRoyaltyParams = {
  $$type: "ReportRoyaltyParams";
  query_id: bigint;
  numerator: bigint;
  denominator: bigint;
  destination: Address;
};

export function storeReportRoyaltyParams(src: ReportRoyaltyParams) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeUint(2831876269, 32);
    b_0.storeUint(src.query_id, 64);
    b_0.storeUint(src.numerator, 16);
    b_0.storeUint(src.denominator, 16);
    b_0.storeAddress(src.destination);
  };
}

export function loadReportRoyaltyParams(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 2831876269) {
    throw Error("Invalid prefix");
  }
  let _query_id = sc_0.loadUintBig(64);
  let _numerator = sc_0.loadUintBig(16);
  let _denominator = sc_0.loadUintBig(16);
  let _destination = sc_0.loadAddress();
  return {
    $$type: "ReportRoyaltyParams" as const,
    query_id: _query_id,
    numerator: _numerator,
    denominator: _denominator,
    destination: _destination,
  };
}

function loadTupleReportRoyaltyParams(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _numerator = source.readBigNumber();
  let _denominator = source.readBigNumber();
  let _destination = source.readAddress();
  return {
    $$type: "ReportRoyaltyParams" as const,
    query_id: _query_id,
    numerator: _numerator,
    denominator: _denominator,
    destination: _destination,
  };
}

function loadGetterTupleReportRoyaltyParams(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _numerator = source.readBigNumber();
  let _denominator = source.readBigNumber();
  let _destination = source.readAddress();
  return {
    $$type: "ReportRoyaltyParams" as const,
    query_id: _query_id,
    numerator: _numerator,
    denominator: _denominator,
    destination: _destination,
  };
}

function storeTupleReportRoyaltyParams(source: ReportRoyaltyParams) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.query_id);
  builder.writeNumber(source.numerator);
  builder.writeNumber(source.denominator);
  builder.writeAddress(source.destination);
  return builder.build();
}

function dictValueParserReportRoyaltyParams(): DictionaryValue<ReportRoyaltyParams> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(
        beginCell().store(storeReportRoyaltyParams(src)).endCell()
      );
    },
    parse: src => {
      return loadReportRoyaltyParams(src.loadRef().beginParse());
    },
  };
}

export type CollectionData = {
  $$type: "CollectionData";
  next_item_index: bigint;
  collection_content: Cell;
  owner_address: Address;
};

export function storeCollectionData(src: CollectionData) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeInt(src.next_item_index, 257);
    b_0.storeRef(src.collection_content);
    b_0.storeAddress(src.owner_address);
  };
}

export function loadCollectionData(slice: Slice) {
  let sc_0 = slice;
  let _next_item_index = sc_0.loadIntBig(257);
  let _collection_content = sc_0.loadRef();
  let _owner_address = sc_0.loadAddress();
  return {
    $$type: "CollectionData" as const,
    next_item_index: _next_item_index,
    collection_content: _collection_content,
    owner_address: _owner_address,
  };
}

function loadTupleCollectionData(source: TupleReader) {
  let _next_item_index = source.readBigNumber();
  let _collection_content = source.readCell();
  let _owner_address = source.readAddress();
  return {
    $$type: "CollectionData" as const,
    next_item_index: _next_item_index,
    collection_content: _collection_content,
    owner_address: _owner_address,
  };
}

function loadGetterTupleCollectionData(source: TupleReader) {
  let _next_item_index = source.readBigNumber();
  let _collection_content = source.readCell();
  let _owner_address = source.readAddress();
  return {
    $$type: "CollectionData" as const,
    next_item_index: _next_item_index,
    collection_content: _collection_content,
    owner_address: _owner_address,
  };
}

function storeTupleCollectionData(source: CollectionData) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.next_item_index);
  builder.writeCell(source.collection_content);
  builder.writeAddress(source.owner_address);
  return builder.build();
}

function dictValueParserCollectionData(): DictionaryValue<CollectionData> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(beginCell().store(storeCollectionData(src)).endCell());
    },
    parse: src => {
      return loadCollectionData(src.loadRef().beginParse());
    },
  };
}

export type RoyaltyParams = {
  $$type: "RoyaltyParams";
  numerator: bigint;
  denominator: bigint;
  destination: Address;
};

export function storeRoyaltyParams(src: RoyaltyParams) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeInt(src.numerator, 257);
    b_0.storeInt(src.denominator, 257);
    b_0.storeAddress(src.destination);
  };
}

export function loadRoyaltyParams(slice: Slice) {
  let sc_0 = slice;
  let _numerator = sc_0.loadIntBig(257);
  let _denominator = sc_0.loadIntBig(257);
  let _destination = sc_0.loadAddress();
  return {
    $$type: "RoyaltyParams" as const,
    numerator: _numerator,
    denominator: _denominator,
    destination: _destination,
  };
}

function loadTupleRoyaltyParams(source: TupleReader) {
  let _numerator = source.readBigNumber();
  let _denominator = source.readBigNumber();
  let _destination = source.readAddress();
  return {
    $$type: "RoyaltyParams" as const,
    numerator: _numerator,
    denominator: _denominator,
    destination: _destination,
  };
}

function loadGetterTupleRoyaltyParams(source: TupleReader) {
  let _numerator = source.readBigNumber();
  let _denominator = source.readBigNumber();
  let _destination = source.readAddress();
  return {
    $$type: "RoyaltyParams" as const,
    numerator: _numerator,
    denominator: _denominator,
    destination: _destination,
  };
}

function storeTupleRoyaltyParams(source: RoyaltyParams) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.numerator);
  builder.writeNumber(source.denominator);
  builder.writeAddress(source.destination);
  return builder.build();
}

function dictValueParserRoyaltyParams(): DictionaryValue<RoyaltyParams> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(beginCell().store(storeRoyaltyParams(src)).endCell());
    },
    parse: src => {
      return loadRoyaltyParams(src.loadRef().beginParse());
    },
  };
}

export type CollectionSetupParams = {
  $$type: "CollectionSetupParams";
  owner_address: Address;
  master_address: Address;
  collection_content: Cell;
  nft_individual_content_url: Cell;
  royalty_params: RoyaltyParams;
  mint_limit: bigint;
  nft_price: bigint;
  mint_time_limit: bigint;
  is_sbt: bigint;
};

export function storeCollectionSetupParams(src: CollectionSetupParams) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeUint(1677038385, 32);
    b_0.storeAddress(src.owner_address);
    b_0.storeAddress(src.master_address);
    b_0.storeRef(src.collection_content);
    b_0.storeRef(src.nft_individual_content_url);
    let b_1 = new Builder();
    b_1.store(storeRoyaltyParams(src.royalty_params));
    let b_2 = new Builder();
    b_2.storeInt(src.mint_limit, 257);
    b_2.storeInt(src.nft_price, 257);
    b_2.storeInt(src.mint_time_limit, 257);
    let b_3 = new Builder();
    b_3.storeInt(src.is_sbt, 257);
    b_2.storeRef(b_3.endCell());
    b_1.storeRef(b_2.endCell());
    b_0.storeRef(b_1.endCell());
  };
}

export function loadCollectionSetupParams(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 1677038385) {
    throw Error("Invalid prefix");
  }
  let _owner_address = sc_0.loadAddress();
  let _master_address = sc_0.loadAddress();
  let _collection_content = sc_0.loadRef();
  let _nft_individual_content_url = sc_0.loadRef();
  let sc_1 = sc_0.loadRef().beginParse();
  let _royalty_params = loadRoyaltyParams(sc_1);
  let sc_2 = sc_1.loadRef().beginParse();
  let _mint_limit = sc_2.loadIntBig(257);
  let _nft_price = sc_2.loadIntBig(257);
  let _mint_time_limit = sc_2.loadIntBig(257);
  let sc_3 = sc_2.loadRef().beginParse();
  let _is_sbt = sc_3.loadIntBig(257);
  return {
    $$type: "CollectionSetupParams" as const,
    owner_address: _owner_address,
    master_address: _master_address,
    collection_content: _collection_content,
    nft_individual_content_url: _nft_individual_content_url,
    royalty_params: _royalty_params,
    mint_limit: _mint_limit,
    nft_price: _nft_price,
    mint_time_limit: _mint_time_limit,
    is_sbt: _is_sbt,
  };
}

function loadTupleCollectionSetupParams(source: TupleReader) {
  let _owner_address = source.readAddress();
  let _master_address = source.readAddress();
  let _collection_content = source.readCell();
  let _nft_individual_content_url = source.readCell();
  const _royalty_params = loadTupleRoyaltyParams(source);
  let _mint_limit = source.readBigNumber();
  let _nft_price = source.readBigNumber();
  let _mint_time_limit = source.readBigNumber();
  let _is_sbt = source.readBigNumber();
  return {
    $$type: "CollectionSetupParams" as const,
    owner_address: _owner_address,
    master_address: _master_address,
    collection_content: _collection_content,
    nft_individual_content_url: _nft_individual_content_url,
    royalty_params: _royalty_params,
    mint_limit: _mint_limit,
    nft_price: _nft_price,
    mint_time_limit: _mint_time_limit,
    is_sbt: _is_sbt,
  };
}

function loadGetterTupleCollectionSetupParams(source: TupleReader) {
  let _owner_address = source.readAddress();
  let _master_address = source.readAddress();
  let _collection_content = source.readCell();
  let _nft_individual_content_url = source.readCell();
  const _royalty_params = loadGetterTupleRoyaltyParams(source);
  let _mint_limit = source.readBigNumber();
  let _nft_price = source.readBigNumber();
  let _mint_time_limit = source.readBigNumber();
  let _is_sbt = source.readBigNumber();
  return {
    $$type: "CollectionSetupParams" as const,
    owner_address: _owner_address,
    master_address: _master_address,
    collection_content: _collection_content,
    nft_individual_content_url: _nft_individual_content_url,
    royalty_params: _royalty_params,
    mint_limit: _mint_limit,
    nft_price: _nft_price,
    mint_time_limit: _mint_time_limit,
    is_sbt: _is_sbt,
  };
}

function storeTupleCollectionSetupParams(source: CollectionSetupParams) {
  let builder = new TupleBuilder();
  builder.writeAddress(source.owner_address);
  builder.writeAddress(source.master_address);
  builder.writeCell(source.collection_content);
  builder.writeCell(source.nft_individual_content_url);
  builder.writeTuple(storeTupleRoyaltyParams(source.royalty_params));
  builder.writeNumber(source.mint_limit);
  builder.writeNumber(source.nft_price);
  builder.writeNumber(source.mint_time_limit);
  builder.writeNumber(source.is_sbt);
  return builder.build();
}

function dictValueParserCollectionSetupParams(): DictionaryValue<CollectionSetupParams> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(
        beginCell().store(storeCollectionSetupParams(src)).endCell()
      );
    },
    parse: src => {
      return loadCollectionSetupParams(src.loadRef().beginParse());
    },
  };
}

export type CollectionMintParams = {
  $$type: "CollectionMintParams";
  queryId: bigint;
  owner_address: Address;
  collection_content: Cell;
  nft_individual_content_url: Cell;
  royalty_params: RoyaltyParams;
  mint_limit: bigint;
  mint_time_limit: bigint;
  is_sbt: bigint;
  nft_price: bigint;
};

export function storeCollectionMintParams(src: CollectionMintParams) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeUint(2856639386, 32);
    b_0.storeInt(src.queryId, 257);
    b_0.storeAddress(src.owner_address);
    b_0.storeRef(src.collection_content);
    b_0.storeRef(src.nft_individual_content_url);
    let b_1 = new Builder();
    b_1.store(storeRoyaltyParams(src.royalty_params));
    let b_2 = new Builder();
    b_2.storeInt(src.mint_limit, 257);
    b_2.storeInt(src.mint_time_limit, 257);
    b_2.storeInt(src.is_sbt, 257);
    let b_3 = new Builder();
    b_3.storeInt(src.nft_price, 257);
    b_2.storeRef(b_3.endCell());
    b_1.storeRef(b_2.endCell());
    b_0.storeRef(b_1.endCell());
  };
}

export function loadCollectionMintParams(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 2856639386) {
    throw Error("Invalid prefix");
  }
  let _queryId = sc_0.loadIntBig(257);
  let _owner_address = sc_0.loadAddress();
  let _collection_content = sc_0.loadRef();
  let _nft_individual_content_url = sc_0.loadRef();
  let sc_1 = sc_0.loadRef().beginParse();
  let _royalty_params = loadRoyaltyParams(sc_1);
  let sc_2 = sc_1.loadRef().beginParse();
  let _mint_limit = sc_2.loadIntBig(257);
  let _mint_time_limit = sc_2.loadIntBig(257);
  let _is_sbt = sc_2.loadIntBig(257);
  let sc_3 = sc_2.loadRef().beginParse();
  let _nft_price = sc_3.loadIntBig(257);
  return {
    $$type: "CollectionMintParams" as const,
    queryId: _queryId,
    owner_address: _owner_address,
    collection_content: _collection_content,
    nft_individual_content_url: _nft_individual_content_url,
    royalty_params: _royalty_params,
    mint_limit: _mint_limit,
    mint_time_limit: _mint_time_limit,
    is_sbt: _is_sbt,
    nft_price: _nft_price,
  };
}

function loadTupleCollectionMintParams(source: TupleReader) {
  let _queryId = source.readBigNumber();
  let _owner_address = source.readAddress();
  let _collection_content = source.readCell();
  let _nft_individual_content_url = source.readCell();
  const _royalty_params = loadTupleRoyaltyParams(source);
  let _mint_limit = source.readBigNumber();
  let _mint_time_limit = source.readBigNumber();
  let _is_sbt = source.readBigNumber();
  let _nft_price = source.readBigNumber();
  return {
    $$type: "CollectionMintParams" as const,
    queryId: _queryId,
    owner_address: _owner_address,
    collection_content: _collection_content,
    nft_individual_content_url: _nft_individual_content_url,
    royalty_params: _royalty_params,
    mint_limit: _mint_limit,
    mint_time_limit: _mint_time_limit,
    is_sbt: _is_sbt,
    nft_price: _nft_price,
  };
}

function loadGetterTupleCollectionMintParams(source: TupleReader) {
  let _queryId = source.readBigNumber();
  let _owner_address = source.readAddress();
  let _collection_content = source.readCell();
  let _nft_individual_content_url = source.readCell();
  const _royalty_params = loadGetterTupleRoyaltyParams(source);
  let _mint_limit = source.readBigNumber();
  let _mint_time_limit = source.readBigNumber();
  let _is_sbt = source.readBigNumber();
  let _nft_price = source.readBigNumber();
  return {
    $$type: "CollectionMintParams" as const,
    queryId: _queryId,
    owner_address: _owner_address,
    collection_content: _collection_content,
    nft_individual_content_url: _nft_individual_content_url,
    royalty_params: _royalty_params,
    mint_limit: _mint_limit,
    mint_time_limit: _mint_time_limit,
    is_sbt: _is_sbt,
    nft_price: _nft_price,
  };
}

function storeTupleCollectionMintParams(source: CollectionMintParams) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.queryId);
  builder.writeAddress(source.owner_address);
  builder.writeCell(source.collection_content);
  builder.writeCell(source.nft_individual_content_url);
  builder.writeTuple(storeTupleRoyaltyParams(source.royalty_params));
  builder.writeNumber(source.mint_limit);
  builder.writeNumber(source.mint_time_limit);
  builder.writeNumber(source.is_sbt);
  builder.writeNumber(source.nft_price);
  return builder.build();
}

function dictValueParserCollectionMintParams(): DictionaryValue<CollectionMintParams> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(
        beginCell().store(storeCollectionMintParams(src)).endCell()
      );
    },
    parse: src => {
      return loadCollectionMintParams(src.loadRef().beginParse());
    },
  };
}

export type Transfer = {
  $$type: "Transfer";
  is_sbt: bigint | null;
  query_id: bigint;
  new_owner: Address;
  response_destination: Address | null;
  custom_payload: Cell | null;
  forward_amount: bigint;
  forward_payload: Slice;
};

export function storeTransfer(src: Transfer) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeUint(1607220500, 32);
    if (src.is_sbt !== null && src.is_sbt !== undefined) {
      b_0.storeBit(true).storeInt(src.is_sbt, 257);
    } else {
      b_0.storeBit(false);
    }
    b_0.storeUint(src.query_id, 64);
    b_0.storeAddress(src.new_owner);
    b_0.storeAddress(src.response_destination);
    if (src.custom_payload !== null && src.custom_payload !== undefined) {
      b_0.storeBit(true).storeRef(src.custom_payload);
    } else {
      b_0.storeBit(false);
    }
    b_0.storeCoins(src.forward_amount);
    b_0.storeBuilder(src.forward_payload.asBuilder());
  };
}

export function loadTransfer(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 1607220500) {
    throw Error("Invalid prefix");
  }
  let _is_sbt = sc_0.loadBit() ? sc_0.loadIntBig(257) : null;
  let _query_id = sc_0.loadUintBig(64);
  let _new_owner = sc_0.loadAddress();
  let _response_destination = sc_0.loadMaybeAddress();
  let _custom_payload = sc_0.loadBit() ? sc_0.loadRef() : null;
  let _forward_amount = sc_0.loadCoins();
  let _forward_payload = sc_0;
  return {
    $$type: "Transfer" as const,
    is_sbt: _is_sbt,
    query_id: _query_id,
    new_owner: _new_owner,
    response_destination: _response_destination,
    custom_payload: _custom_payload,
    forward_amount: _forward_amount,
    forward_payload: _forward_payload,
  };
}

function loadTupleTransfer(source: TupleReader) {
  let _is_sbt = source.readBigNumberOpt();
  let _query_id = source.readBigNumber();
  let _new_owner = source.readAddress();
  let _response_destination = source.readAddressOpt();
  let _custom_payload = source.readCellOpt();
  let _forward_amount = source.readBigNumber();
  let _forward_payload = source.readCell().asSlice();
  return {
    $$type: "Transfer" as const,
    is_sbt: _is_sbt,
    query_id: _query_id,
    new_owner: _new_owner,
    response_destination: _response_destination,
    custom_payload: _custom_payload,
    forward_amount: _forward_amount,
    forward_payload: _forward_payload,
  };
}

function loadGetterTupleTransfer(source: TupleReader) {
  let _is_sbt = source.readBigNumberOpt();
  let _query_id = source.readBigNumber();
  let _new_owner = source.readAddress();
  let _response_destination = source.readAddressOpt();
  let _custom_payload = source.readCellOpt();
  let _forward_amount = source.readBigNumber();
  let _forward_payload = source.readCell().asSlice();
  return {
    $$type: "Transfer" as const,
    is_sbt: _is_sbt,
    query_id: _query_id,
    new_owner: _new_owner,
    response_destination: _response_destination,
    custom_payload: _custom_payload,
    forward_amount: _forward_amount,
    forward_payload: _forward_payload,
  };
}

function storeTupleTransfer(source: Transfer) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.is_sbt);
  builder.writeNumber(source.query_id);
  builder.writeAddress(source.new_owner);
  builder.writeAddress(source.response_destination);
  builder.writeCell(source.custom_payload);
  builder.writeNumber(source.forward_amount);
  builder.writeSlice(source.forward_payload.asCell());
  return builder.build();
}

function dictValueParserTransfer(): DictionaryValue<Transfer> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(beginCell().store(storeTransfer(src)).endCell());
    },
    parse: src => {
      return loadTransfer(src.loadRef().beginParse());
    },
  };
}

export type OwnershipAssigned = {
  $$type: "OwnershipAssigned";
  query_id: bigint;
  prev_owner: Address;
  forward_payload: Slice;
};

export function storeOwnershipAssigned(src: OwnershipAssigned) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeUint(85167505, 32);
    b_0.storeUint(src.query_id, 64);
    b_0.storeAddress(src.prev_owner);
    b_0.storeBuilder(src.forward_payload.asBuilder());
  };
}

export function loadOwnershipAssigned(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 85167505) {
    throw Error("Invalid prefix");
  }
  let _query_id = sc_0.loadUintBig(64);
  let _prev_owner = sc_0.loadAddress();
  let _forward_payload = sc_0;
  return {
    $$type: "OwnershipAssigned" as const,
    query_id: _query_id,
    prev_owner: _prev_owner,
    forward_payload: _forward_payload,
  };
}

function loadTupleOwnershipAssigned(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _prev_owner = source.readAddress();
  let _forward_payload = source.readCell().asSlice();
  return {
    $$type: "OwnershipAssigned" as const,
    query_id: _query_id,
    prev_owner: _prev_owner,
    forward_payload: _forward_payload,
  };
}

function loadGetterTupleOwnershipAssigned(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _prev_owner = source.readAddress();
  let _forward_payload = source.readCell().asSlice();
  return {
    $$type: "OwnershipAssigned" as const,
    query_id: _query_id,
    prev_owner: _prev_owner,
    forward_payload: _forward_payload,
  };
}

function storeTupleOwnershipAssigned(source: OwnershipAssigned) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.query_id);
  builder.writeAddress(source.prev_owner);
  builder.writeSlice(source.forward_payload.asCell());
  return builder.build();
}

function dictValueParserOwnershipAssigned(): DictionaryValue<OwnershipAssigned> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(
        beginCell().store(storeOwnershipAssigned(src)).endCell()
      );
    },
    parse: src => {
      return loadOwnershipAssigned(src.loadRef().beginParse());
    },
  };
}

export type Excesses = {
  $$type: "Excesses";
  query_id: bigint;
};

export function storeExcesses(src: Excesses) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeUint(3576854235, 32);
    b_0.storeUint(src.query_id, 64);
  };
}

export function loadExcesses(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 3576854235) {
    throw Error("Invalid prefix");
  }
  let _query_id = sc_0.loadUintBig(64);
  return { $$type: "Excesses" as const, query_id: _query_id };
}

function loadTupleExcesses(source: TupleReader) {
  let _query_id = source.readBigNumber();
  return { $$type: "Excesses" as const, query_id: _query_id };
}

function loadGetterTupleExcesses(source: TupleReader) {
  let _query_id = source.readBigNumber();
  return { $$type: "Excesses" as const, query_id: _query_id };
}

function storeTupleExcesses(source: Excesses) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.query_id);
  return builder.build();
}

function dictValueParserExcesses(): DictionaryValue<Excesses> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(beginCell().store(storeExcesses(src)).endCell());
    },
    parse: src => {
      return loadExcesses(src.loadRef().beginParse());
    },
  };
}

export type GetStaticData = {
  $$type: "GetStaticData";
  query_id: bigint;
};

export function storeGetStaticData(src: GetStaticData) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeUint(801842850, 32);
    b_0.storeUint(src.query_id, 64);
  };
}

export function loadGetStaticData(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 801842850) {
    throw Error("Invalid prefix");
  }
  let _query_id = sc_0.loadUintBig(64);
  return { $$type: "GetStaticData" as const, query_id: _query_id };
}

function loadTupleGetStaticData(source: TupleReader) {
  let _query_id = source.readBigNumber();
  return { $$type: "GetStaticData" as const, query_id: _query_id };
}

function loadGetterTupleGetStaticData(source: TupleReader) {
  let _query_id = source.readBigNumber();
  return { $$type: "GetStaticData" as const, query_id: _query_id };
}

function storeTupleGetStaticData(source: GetStaticData) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.query_id);
  return builder.build();
}

function dictValueParserGetStaticData(): DictionaryValue<GetStaticData> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(beginCell().store(storeGetStaticData(src)).endCell());
    },
    parse: src => {
      return loadGetStaticData(src.loadRef().beginParse());
    },
  };
}

export type ReportStaticData = {
  $$type: "ReportStaticData";
  query_id: bigint;
  index_id: bigint;
  collection: Address;
};

export function storeReportStaticData(src: ReportStaticData) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeUint(2339837749, 32);
    b_0.storeUint(src.query_id, 64);
    b_0.storeInt(src.index_id, 257);
    b_0.storeAddress(src.collection);
  };
}

export function loadReportStaticData(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 2339837749) {
    throw Error("Invalid prefix");
  }
  let _query_id = sc_0.loadUintBig(64);
  let _index_id = sc_0.loadIntBig(257);
  let _collection = sc_0.loadAddress();
  return {
    $$type: "ReportStaticData" as const,
    query_id: _query_id,
    index_id: _index_id,
    collection: _collection,
  };
}

function loadTupleReportStaticData(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _index_id = source.readBigNumber();
  let _collection = source.readAddress();
  return {
    $$type: "ReportStaticData" as const,
    query_id: _query_id,
    index_id: _index_id,
    collection: _collection,
  };
}

function loadGetterTupleReportStaticData(source: TupleReader) {
  let _query_id = source.readBigNumber();
  let _index_id = source.readBigNumber();
  let _collection = source.readAddress();
  return {
    $$type: "ReportStaticData" as const,
    query_id: _query_id,
    index_id: _index_id,
    collection: _collection,
  };
}

function storeTupleReportStaticData(source: ReportStaticData) {
  let builder = new TupleBuilder();
  builder.writeNumber(source.query_id);
  builder.writeNumber(source.index_id);
  builder.writeAddress(source.collection);
  return builder.build();
}

function dictValueParserReportStaticData(): DictionaryValue<ReportStaticData> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(beginCell().store(storeReportStaticData(src)).endCell());
    },
    parse: src => {
      return loadReportStaticData(src.loadRef().beginParse());
    },
  };
}

export type GetNftData = {
  $$type: "GetNftData";
  is_initialized: boolean;
  index: bigint;
  collection_address: Address;
  owner_address: Address;
  individual_content: Cell;
};

export function storeGetNftData(src: GetNftData) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeBit(src.is_initialized);
    b_0.storeInt(src.index, 257);
    b_0.storeAddress(src.collection_address);
    b_0.storeAddress(src.owner_address);
    b_0.storeRef(src.individual_content);
  };
}

export function loadGetNftData(slice: Slice) {
  let sc_0 = slice;
  let _is_initialized = sc_0.loadBit();
  let _index = sc_0.loadIntBig(257);
  let _collection_address = sc_0.loadAddress();
  let _owner_address = sc_0.loadAddress();
  let _individual_content = sc_0.loadRef();
  return {
    $$type: "GetNftData" as const,
    is_initialized: _is_initialized,
    index: _index,
    collection_address: _collection_address,
    owner_address: _owner_address,
    individual_content: _individual_content,
  };
}

function loadTupleGetNftData(source: TupleReader) {
  let _is_initialized = source.readBoolean();
  let _index = source.readBigNumber();
  let _collection_address = source.readAddress();
  let _owner_address = source.readAddress();
  let _individual_content = source.readCell();
  return {
    $$type: "GetNftData" as const,
    is_initialized: _is_initialized,
    index: _index,
    collection_address: _collection_address,
    owner_address: _owner_address,
    individual_content: _individual_content,
  };
}

function loadGetterTupleGetNftData(source: TupleReader) {
  let _is_initialized = source.readBoolean();
  let _index = source.readBigNumber();
  let _collection_address = source.readAddress();
  let _owner_address = source.readAddress();
  let _individual_content = source.readCell();
  return {
    $$type: "GetNftData" as const,
    is_initialized: _is_initialized,
    index: _index,
    collection_address: _collection_address,
    owner_address: _owner_address,
    individual_content: _individual_content,
  };
}

function storeTupleGetNftData(source: GetNftData) {
  let builder = new TupleBuilder();
  builder.writeBoolean(source.is_initialized);
  builder.writeNumber(source.index);
  builder.writeAddress(source.collection_address);
  builder.writeAddress(source.owner_address);
  builder.writeCell(source.individual_content);
  return builder.build();
}

function dictValueParserGetNftData(): DictionaryValue<GetNftData> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(beginCell().store(storeGetNftData(src)).endCell());
    },
    parse: src => {
      return loadGetNftData(src.loadRef().beginParse());
    },
  };
}

export type CollectionMasterData = {
  $$type: "CollectionMasterData";
  master: Address;
  mint_limit: bigint;
  price: bigint;
  mint_time_limit: bigint;
  is_sbt: bigint;
  index_in_collection: bigint;
};

export function storeCollectionMasterData(src: CollectionMasterData) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeAddress(src.master);
    b_0.storeInt(src.mint_limit, 257);
    b_0.storeInt(src.price, 257);
    let b_1 = new Builder();
    b_1.storeInt(src.mint_time_limit, 257);
    b_1.storeInt(src.is_sbt, 257);
    b_1.storeInt(src.index_in_collection, 257);
    b_0.storeRef(b_1.endCell());
  };
}

export function loadCollectionMasterData(slice: Slice) {
  let sc_0 = slice;
  let _master = sc_0.loadAddress();
  let _mint_limit = sc_0.loadIntBig(257);
  let _price = sc_0.loadIntBig(257);
  let sc_1 = sc_0.loadRef().beginParse();
  let _mint_time_limit = sc_1.loadIntBig(257);
  let _is_sbt = sc_1.loadIntBig(257);
  let _index_in_collection = sc_1.loadIntBig(257);
  return {
    $$type: "CollectionMasterData" as const,
    master: _master,
    mint_limit: _mint_limit,
    price: _price,
    mint_time_limit: _mint_time_limit,
    is_sbt: _is_sbt,
    index_in_collection: _index_in_collection,
  };
}

function loadTupleCollectionMasterData(source: TupleReader) {
  let _master = source.readAddress();
  let _mint_limit = source.readBigNumber();
  let _price = source.readBigNumber();
  let _mint_time_limit = source.readBigNumber();
  let _is_sbt = source.readBigNumber();
  let _index_in_collection = source.readBigNumber();
  return {
    $$type: "CollectionMasterData" as const,
    master: _master,
    mint_limit: _mint_limit,
    price: _price,
    mint_time_limit: _mint_time_limit,
    is_sbt: _is_sbt,
    index_in_collection: _index_in_collection,
  };
}

function loadGetterTupleCollectionMasterData(source: TupleReader) {
  let _master = source.readAddress();
  let _mint_limit = source.readBigNumber();
  let _price = source.readBigNumber();
  let _mint_time_limit = source.readBigNumber();
  let _is_sbt = source.readBigNumber();
  let _index_in_collection = source.readBigNumber();
  return {
    $$type: "CollectionMasterData" as const,
    master: _master,
    mint_limit: _mint_limit,
    price: _price,
    mint_time_limit: _mint_time_limit,
    is_sbt: _is_sbt,
    index_in_collection: _index_in_collection,
  };
}

function storeTupleCollectionMasterData(source: CollectionMasterData) {
  let builder = new TupleBuilder();
  builder.writeAddress(source.master);
  builder.writeNumber(source.mint_limit);
  builder.writeNumber(source.price);
  builder.writeNumber(source.mint_time_limit);
  builder.writeNumber(source.is_sbt);
  builder.writeNumber(source.index_in_collection);
  return builder.build();
}

function dictValueParserCollectionMasterData(): DictionaryValue<CollectionMasterData> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(
        beginCell().store(storeCollectionMasterData(src)).endCell()
      );
    },
    parse: src => {
      return loadCollectionMasterData(src.loadRef().beginParse());
    },
  };
}

export type NftItem$Data = {
  $$type: "NftItem$Data";
  collection_address: Address;
  item_index: bigint;
  is_initialized: boolean;
  owner: Address | null;
  individual_content: Cell | null;
  is_sbt: bigint | null;
};

export function storeNftItem$Data(src: NftItem$Data) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeAddress(src.collection_address);
    b_0.storeInt(src.item_index, 257);
    b_0.storeBit(src.is_initialized);
    b_0.storeAddress(src.owner);
    if (
      src.individual_content !== null &&
      src.individual_content !== undefined
    ) {
      b_0.storeBit(true).storeRef(src.individual_content);
    } else {
      b_0.storeBit(false);
    }
    let b_1 = new Builder();
    if (src.is_sbt !== null && src.is_sbt !== undefined) {
      b_1.storeBit(true).storeInt(src.is_sbt, 257);
    } else {
      b_1.storeBit(false);
    }
    b_0.storeRef(b_1.endCell());
  };
}

export function loadNftItem$Data(slice: Slice) {
  let sc_0 = slice;
  let _collection_address = sc_0.loadAddress();
  let _item_index = sc_0.loadIntBig(257);
  let _is_initialized = sc_0.loadBit();
  let _owner = sc_0.loadMaybeAddress();
  let _individual_content = sc_0.loadBit() ? sc_0.loadRef() : null;
  let sc_1 = sc_0.loadRef().beginParse();
  let _is_sbt = sc_1.loadBit() ? sc_1.loadIntBig(257) : null;
  return {
    $$type: "NftItem$Data" as const,
    collection_address: _collection_address,
    item_index: _item_index,
    is_initialized: _is_initialized,
    owner: _owner,
    individual_content: _individual_content,
    is_sbt: _is_sbt,
  };
}

function loadTupleNftItem$Data(source: TupleReader) {
  let _collection_address = source.readAddress();
  let _item_index = source.readBigNumber();
  let _is_initialized = source.readBoolean();
  let _owner = source.readAddressOpt();
  let _individual_content = source.readCellOpt();
  let _is_sbt = source.readBigNumberOpt();
  return {
    $$type: "NftItem$Data" as const,
    collection_address: _collection_address,
    item_index: _item_index,
    is_initialized: _is_initialized,
    owner: _owner,
    individual_content: _individual_content,
    is_sbt: _is_sbt,
  };
}

function loadGetterTupleNftItem$Data(source: TupleReader) {
  let _collection_address = source.readAddress();
  let _item_index = source.readBigNumber();
  let _is_initialized = source.readBoolean();
  let _owner = source.readAddressOpt();
  let _individual_content = source.readCellOpt();
  let _is_sbt = source.readBigNumberOpt();
  return {
    $$type: "NftItem$Data" as const,
    collection_address: _collection_address,
    item_index: _item_index,
    is_initialized: _is_initialized,
    owner: _owner,
    individual_content: _individual_content,
    is_sbt: _is_sbt,
  };
}

function storeTupleNftItem$Data(source: NftItem$Data) {
  let builder = new TupleBuilder();
  builder.writeAddress(source.collection_address);
  builder.writeNumber(source.item_index);
  builder.writeBoolean(source.is_initialized);
  builder.writeAddress(source.owner);
  builder.writeCell(source.individual_content);
  builder.writeNumber(source.is_sbt);
  return builder.build();
}

function dictValueParserNftItem$Data(): DictionaryValue<NftItem$Data> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(beginCell().store(storeNftItem$Data(src)).endCell());
    },
    parse: src => {
      return loadNftItem$Data(src.loadRef().beginParse());
    },
  };
}

export type TransferOwner = {
  $$type: "TransferOwner";
  new_owner: Address;
};

export function storeTransferOwner(src: TransferOwner) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeUint(836118768, 32);
    b_0.storeAddress(src.new_owner);
  };
}

export function loadTransferOwner(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 836118768) {
    throw Error("Invalid prefix");
  }
  let _new_owner = sc_0.loadAddress();
  return { $$type: "TransferOwner" as const, new_owner: _new_owner };
}

function loadTupleTransferOwner(source: TupleReader) {
  let _new_owner = source.readAddress();
  return { $$type: "TransferOwner" as const, new_owner: _new_owner };
}

function loadGetterTupleTransferOwner(source: TupleReader) {
  let _new_owner = source.readAddress();
  return { $$type: "TransferOwner" as const, new_owner: _new_owner };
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
    parse: src => {
      return loadTransferOwner(src.loadRef().beginParse());
    },
  };
}

export type Withdraw = {
  $$type: "Withdraw";
  to: Address;
};

export function storeWithdraw(src: Withdraw) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeUint(1318511648, 32);
    b_0.storeAddress(src.to);
  };
}

export function loadWithdraw(slice: Slice) {
  let sc_0 = slice;
  if (sc_0.loadUint(32) !== 1318511648) {
    throw Error("Invalid prefix");
  }
  let _to = sc_0.loadAddress();
  return { $$type: "Withdraw" as const, to: _to };
}

function loadTupleWithdraw(source: TupleReader) {
  let _to = source.readAddress();
  return { $$type: "Withdraw" as const, to: _to };
}

function loadGetterTupleWithdraw(source: TupleReader) {
  let _to = source.readAddress();
  return { $$type: "Withdraw" as const, to: _to };
}

function storeTupleWithdraw(source: Withdraw) {
  let builder = new TupleBuilder();
  builder.writeAddress(source.to);
  return builder.build();
}

function dictValueParserWithdraw(): DictionaryValue<Withdraw> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(beginCell().store(storeWithdraw(src)).endCell());
    },
    parse: src => {
      return loadWithdraw(src.loadRef().beginParse());
    },
  };
}

export type MasterData = {
  $$type: "MasterData";
  master: Address;
  next_collection_index: bigint;
  collection_creation_price: bigint;
};

export function storeMasterData(src: MasterData) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeAddress(src.master);
    b_0.storeInt(src.next_collection_index, 257);
    b_0.storeInt(src.collection_creation_price, 257);
  };
}

export function loadMasterData(slice: Slice) {
  let sc_0 = slice;
  let _master = sc_0.loadAddress();
  let _next_collection_index = sc_0.loadIntBig(257);
  let _collection_creation_price = sc_0.loadIntBig(257);
  return {
    $$type: "MasterData" as const,
    master: _master,
    next_collection_index: _next_collection_index,
    collection_creation_price: _collection_creation_price,
  };
}

function loadTupleMasterData(source: TupleReader) {
  let _master = source.readAddress();
  let _next_collection_index = source.readBigNumber();
  let _collection_creation_price = source.readBigNumber();
  return {
    $$type: "MasterData" as const,
    master: _master,
    next_collection_index: _next_collection_index,
    collection_creation_price: _collection_creation_price,
  };
}

function loadGetterTupleMasterData(source: TupleReader) {
  let _master = source.readAddress();
  let _next_collection_index = source.readBigNumber();
  let _collection_creation_price = source.readBigNumber();
  return {
    $$type: "MasterData" as const,
    master: _master,
    next_collection_index: _next_collection_index,
    collection_creation_price: _collection_creation_price,
  };
}

function storeTupleMasterData(source: MasterData) {
  let builder = new TupleBuilder();
  builder.writeAddress(source.master);
  builder.writeNumber(source.next_collection_index);
  builder.writeNumber(source.collection_creation_price);
  return builder.build();
}

function dictValueParserMasterData(): DictionaryValue<MasterData> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(beginCell().store(storeMasterData(src)).endCell());
    },
    parse: src => {
      return loadMasterData(src.loadRef().beginParse());
    },
  };
}

export type SimpleNftMaster$Data = {
  $$type: "SimpleNftMaster$Data";
  owner: Address;
  next_collection_index: bigint;
  collection_creation_price: bigint;
};

export function storeSimpleNftMaster$Data(src: SimpleNftMaster$Data) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeAddress(src.owner);
    b_0.storeInt(src.next_collection_index, 257);
    b_0.storeUint(src.collection_creation_price, 32);
  };
}

export function loadSimpleNftMaster$Data(slice: Slice) {
  let sc_0 = slice;
  let _owner = sc_0.loadAddress();
  let _next_collection_index = sc_0.loadIntBig(257);
  let _collection_creation_price = sc_0.loadUintBig(32);
  return {
    $$type: "SimpleNftMaster$Data" as const,
    owner: _owner,
    next_collection_index: _next_collection_index,
    collection_creation_price: _collection_creation_price,
  };
}

function loadTupleSimpleNftMaster$Data(source: TupleReader) {
  let _owner = source.readAddress();
  let _next_collection_index = source.readBigNumber();
  let _collection_creation_price = source.readBigNumber();
  return {
    $$type: "SimpleNftMaster$Data" as const,
    owner: _owner,
    next_collection_index: _next_collection_index,
    collection_creation_price: _collection_creation_price,
  };
}

function loadGetterTupleSimpleNftMaster$Data(source: TupleReader) {
  let _owner = source.readAddress();
  let _next_collection_index = source.readBigNumber();
  let _collection_creation_price = source.readBigNumber();
  return {
    $$type: "SimpleNftMaster$Data" as const,
    owner: _owner,
    next_collection_index: _next_collection_index,
    collection_creation_price: _collection_creation_price,
  };
}

function storeTupleSimpleNftMaster$Data(source: SimpleNftMaster$Data) {
  let builder = new TupleBuilder();
  builder.writeAddress(source.owner);
  builder.writeNumber(source.next_collection_index);
  builder.writeNumber(source.collection_creation_price);
  return builder.build();
}

function dictValueParserSimpleNftMaster$Data(): DictionaryValue<SimpleNftMaster$Data> {
  return {
    serialize: (src, builder) => {
      builder.storeRef(
        beginCell().store(storeSimpleNftMaster$Data(src)).endCell()
      );
    },
    parse: src => {
      return loadSimpleNftMaster$Data(src.loadRef().beginParse());
    },
  };
}

type SimpleNftCollection_init_args = {
  $$type: "SimpleNftCollection_init_args";
  master_address: Address;
  collection_index: bigint;
};

function initSimpleNftCollection_init_args(src: SimpleNftCollection_init_args) {
  return (builder: Builder) => {
    let b_0 = builder;
    b_0.storeAddress(src.master_address);
    b_0.storeInt(src.collection_index, 257);
  };
}

async function SimpleNftCollection_init(
  master_address: Address,
  collection_index: bigint
) {
  const __code = Cell.fromBase64(
    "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"
  );
  const __system = Cell.fromBase64(
    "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"
  );
  let builder = beginCell();
  builder.storeRef(__system);
  builder.storeUint(0, 1);
  initSimpleNftCollection_init_args({
    $$type: "SimpleNftCollection_init_args",
    master_address,
    collection_index,
  })(builder);
  const __data = builder.endCell();
  return { code: __code, data: __data };
}

const SimpleNftCollection_errors: { [key: number]: { message: string } } = {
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
  2575: { message: `Not from master` },
  4183: { message: `Mint time limit reached` },
  5887: { message: `Token price too low` },
  15074: { message: `Not from owner` },
  16095: { message: `non-sequential Collections` },
  27499: { message: `initialized tx need from collection` },
  29036: { message: `Sbt cannot be transferred` },
  31551: { message: `Creation underpriced` },
  34877: { message: `Collection settings is not setup` },
  39515: { message: `Collection settings is already setup` },
  49280: { message: `not owner` },
  49469: { message: `not from collection` },
  57324: { message: `Mint limit reached` },
  62742: { message: `non-sequential NFTs` },
};

const SimpleNftCollection_types: ABIType[] = [
  {
    name: "StateInit",
    header: null,
    fields: [
      { name: "code", type: { kind: "simple", type: "cell", optional: false } },
      { name: "data", type: { kind: "simple", type: "cell", optional: false } },
    ],
  },
  {
    name: "Context",
    header: null,
    fields: [
      {
        name: "bounced",
        type: { kind: "simple", type: "bool", optional: false },
      },
      {
        name: "sender",
        type: { kind: "simple", type: "address", optional: false },
      },
      {
        name: "value",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      { name: "raw", type: { kind: "simple", type: "slice", optional: false } },
    ],
  },
  {
    name: "SendParameters",
    header: null,
    fields: [
      {
        name: "bounce",
        type: { kind: "simple", type: "bool", optional: false },
      },
      {
        name: "to",
        type: { kind: "simple", type: "address", optional: false },
      },
      {
        name: "value",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "mode",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      { name: "body", type: { kind: "simple", type: "cell", optional: true } },
      { name: "code", type: { kind: "simple", type: "cell", optional: true } },
      { name: "data", type: { kind: "simple", type: "cell", optional: true } },
    ],
  },
  {
    name: "Deploy",
    header: 2490013878,
    fields: [
      {
        name: "queryId",
        type: { kind: "simple", type: "uint", optional: false, format: 64 },
      },
    ],
  },
  {
    name: "DeployOk",
    header: 2952335191,
    fields: [
      {
        name: "queryId",
        type: { kind: "simple", type: "uint", optional: false, format: 64 },
      },
    ],
  },
  {
    name: "FactoryDeploy",
    header: 1829761339,
    fields: [
      {
        name: "queryId",
        type: { kind: "simple", type: "uint", optional: false, format: 64 },
      },
      {
        name: "cashback",
        type: { kind: "simple", type: "address", optional: false },
      },
    ],
  },
  {
    name: "SimpleNftCollection$Data",
    header: null,
    fields: [
      {
        name: "next_item_index",
        type: { kind: "simple", type: "uint", optional: false, format: 32 },
      },
      {
        name: "collection_index",
        type: { kind: "simple", type: "uint", optional: false, format: 32 },
      },
      {
        name: "owner_address",
        type: { kind: "simple", type: "address", optional: true },
      },
      {
        name: "master_address",
        type: { kind: "simple", type: "address", optional: false },
      },
      {
        name: "royalty_params",
        type: { kind: "simple", type: "RoyaltyParams", optional: true },
      },
      {
        name: "collection_content",
        type: { kind: "simple", type: "cell", optional: true },
      },
      {
        name: "individual_content_url",
        type: { kind: "simple", type: "cell", optional: true },
      },
      {
        name: "mint_limit",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "price",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "is_setup",
        type: { kind: "simple", type: "bool", optional: false },
      },
      {
        name: "is_sbt",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "mint_time_limit",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
    ],
  },
  {
    name: "LogEventMintRecord",
    header: 2743565669,
    fields: [
      {
        name: "minter",
        type: { kind: "simple", type: "address", optional: false },
      },
      {
        name: "item_id",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "generate_number",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
    ],
  },
  {
    name: "GetRoyaltyParams",
    header: 1765620048,
    fields: [
      {
        name: "query_id",
        type: { kind: "simple", type: "uint", optional: false, format: 64 },
      },
    ],
  },
  {
    name: "ReportRoyaltyParams",
    header: 2831876269,
    fields: [
      {
        name: "query_id",
        type: { kind: "simple", type: "uint", optional: false, format: 64 },
      },
      {
        name: "numerator",
        type: { kind: "simple", type: "uint", optional: false, format: 16 },
      },
      {
        name: "denominator",
        type: { kind: "simple", type: "uint", optional: false, format: 16 },
      },
      {
        name: "destination",
        type: { kind: "simple", type: "address", optional: false },
      },
    ],
  },
  {
    name: "CollectionData",
    header: null,
    fields: [
      {
        name: "next_item_index",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "collection_content",
        type: { kind: "simple", type: "cell", optional: false },
      },
      {
        name: "owner_address",
        type: { kind: "simple", type: "address", optional: false },
      },
    ],
  },
  {
    name: "RoyaltyParams",
    header: null,
    fields: [
      {
        name: "numerator",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "denominator",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "destination",
        type: { kind: "simple", type: "address", optional: false },
      },
    ],
  },
  {
    name: "CollectionSetupParams",
    header: 1677038385,
    fields: [
      {
        name: "owner_address",
        type: { kind: "simple", type: "address", optional: false },
      },
      {
        name: "master_address",
        type: { kind: "simple", type: "address", optional: false },
      },
      {
        name: "collection_content",
        type: { kind: "simple", type: "cell", optional: false },
      },
      {
        name: "nft_individual_content_url",
        type: { kind: "simple", type: "cell", optional: false },
      },
      {
        name: "royalty_params",
        type: { kind: "simple", type: "RoyaltyParams", optional: false },
      },
      {
        name: "mint_limit",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "nft_price",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "mint_time_limit",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "is_sbt",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
    ],
  },
  {
    name: "CollectionMintParams",
    header: 2856639386,
    fields: [
      {
        name: "queryId",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "owner_address",
        type: { kind: "simple", type: "address", optional: false },
      },
      {
        name: "collection_content",
        type: { kind: "simple", type: "cell", optional: false },
      },
      {
        name: "nft_individual_content_url",
        type: { kind: "simple", type: "cell", optional: false },
      },
      {
        name: "royalty_params",
        type: { kind: "simple", type: "RoyaltyParams", optional: false },
      },
      {
        name: "mint_limit",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "mint_time_limit",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "is_sbt",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "nft_price",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
    ],
  },
  {
    name: "Transfer",
    header: 1607220500,
    fields: [
      {
        name: "is_sbt",
        type: { kind: "simple", type: "int", optional: true, format: 257 },
      },
      {
        name: "query_id",
        type: { kind: "simple", type: "uint", optional: false, format: 64 },
      },
      {
        name: "new_owner",
        type: { kind: "simple", type: "address", optional: false },
      },
      {
        name: "response_destination",
        type: { kind: "simple", type: "address", optional: true },
      },
      {
        name: "custom_payload",
        type: { kind: "simple", type: "cell", optional: true },
      },
      {
        name: "forward_amount",
        type: {
          kind: "simple",
          type: "uint",
          optional: false,
          format: "coins",
        },
      },
      {
        name: "forward_payload",
        type: {
          kind: "simple",
          type: "slice",
          optional: false,
          format: "remainder",
        },
      },
    ],
  },
  {
    name: "OwnershipAssigned",
    header: 85167505,
    fields: [
      {
        name: "query_id",
        type: { kind: "simple", type: "uint", optional: false, format: 64 },
      },
      {
        name: "prev_owner",
        type: { kind: "simple", type: "address", optional: false },
      },
      {
        name: "forward_payload",
        type: {
          kind: "simple",
          type: "slice",
          optional: false,
          format: "remainder",
        },
      },
    ],
  },
  {
    name: "Excesses",
    header: 3576854235,
    fields: [
      {
        name: "query_id",
        type: { kind: "simple", type: "uint", optional: false, format: 64 },
      },
    ],
  },
  {
    name: "GetStaticData",
    header: 801842850,
    fields: [
      {
        name: "query_id",
        type: { kind: "simple", type: "uint", optional: false, format: 64 },
      },
    ],
  },
  {
    name: "ReportStaticData",
    header: 2339837749,
    fields: [
      {
        name: "query_id",
        type: { kind: "simple", type: "uint", optional: false, format: 64 },
      },
      {
        name: "index_id",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "collection",
        type: { kind: "simple", type: "address", optional: false },
      },
    ],
  },
  {
    name: "GetNftData",
    header: null,
    fields: [
      {
        name: "is_initialized",
        type: { kind: "simple", type: "bool", optional: false },
      },
      {
        name: "index",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "collection_address",
        type: { kind: "simple", type: "address", optional: false },
      },
      {
        name: "owner_address",
        type: { kind: "simple", type: "address", optional: false },
      },
      {
        name: "individual_content",
        type: { kind: "simple", type: "cell", optional: false },
      },
    ],
  },
  {
    name: "CollectionMasterData",
    header: null,
    fields: [
      {
        name: "master",
        type: { kind: "simple", type: "address", optional: false },
      },
      {
        name: "mint_limit",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "price",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "mint_time_limit",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "is_sbt",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "index_in_collection",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
    ],
  },
  {
    name: "NftItem$Data",
    header: null,
    fields: [
      {
        name: "collection_address",
        type: { kind: "simple", type: "address", optional: false },
      },
      {
        name: "item_index",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "is_initialized",
        type: { kind: "simple", type: "bool", optional: false },
      },
      {
        name: "owner",
        type: { kind: "simple", type: "address", optional: true },
      },
      {
        name: "individual_content",
        type: { kind: "simple", type: "cell", optional: true },
      },
      {
        name: "is_sbt",
        type: { kind: "simple", type: "int", optional: true, format: 257 },
      },
    ],
  },
  {
    name: "TransferOwner",
    header: 836118768,
    fields: [
      {
        name: "new_owner",
        type: { kind: "simple", type: "address", optional: false },
      },
    ],
  },
  {
    name: "Withdraw",
    header: 1318511648,
    fields: [
      {
        name: "to",
        type: { kind: "simple", type: "address", optional: false },
      },
    ],
  },
  {
    name: "MasterData",
    header: null,
    fields: [
      {
        name: "master",
        type: { kind: "simple", type: "address", optional: false },
      },
      {
        name: "next_collection_index",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "collection_creation_price",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
    ],
  },
  {
    name: "SimpleNftMaster$Data",
    header: null,
    fields: [
      {
        name: "owner",
        type: { kind: "simple", type: "address", optional: false },
      },
      {
        name: "next_collection_index",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "collection_creation_price",
        type: { kind: "simple", type: "uint", optional: false, format: 32 },
      },
    ],
  },
];

const SimpleNftCollection_getters: ABIGetter[] = [
  {
    name: "get_master_data",
    arguments: [],
    returnType: {
      kind: "simple",
      type: "CollectionMasterData",
      optional: false,
    },
  },
  {
    name: "get_collection_data",
    arguments: [],
    returnType: { kind: "simple", type: "CollectionData", optional: false },
  },
  {
    name: "get_nft_address_by_index",
    arguments: [
      {
        name: "item_index",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
    ],
    returnType: { kind: "simple", type: "address", optional: true },
  },
  {
    name: "getNftItemInit",
    arguments: [
      {
        name: "item_index",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
    ],
    returnType: { kind: "simple", type: "StateInit", optional: false },
  },
  {
    name: "get_nft_content",
    arguments: [
      {
        name: "index",
        type: { kind: "simple", type: "int", optional: false, format: 257 },
      },
      {
        name: "individual_content",
        type: { kind: "simple", type: "cell", optional: false },
      },
    ],
    returnType: { kind: "simple", type: "cell", optional: false },
  },
  {
    name: "get_sample_nft_content",
    arguments: [],
    returnType: { kind: "simple", type: "cell", optional: true },
  },
  {
    name: "royalty_params",
    arguments: [],
    returnType: { kind: "simple", type: "RoyaltyParams", optional: false },
  },
];

export const SimpleNftCollection_getterMapping: { [key: string]: string } = {
  get_master_data: "getGetMasterData",
  get_collection_data: "getGetCollectionData",
  get_nft_address_by_index: "getGetNftAddressByIndex",
  getNftItemInit: "getGetNftItemInit",
  get_nft_content: "getGetNftContent",
  get_sample_nft_content: "getGetSampleNftContent",
  royalty_params: "getRoyaltyParams",
};

const SimpleNftCollection_receivers: ABIReceiver[] = [
  {
    receiver: "internal",
    message: { kind: "typed", type: "CollectionSetupParams" },
  },
  { receiver: "internal", message: { kind: "text", text: "Mint" } },
  {
    receiver: "internal",
    message: { kind: "typed", type: "GetRoyaltyParams" },
  },
  { receiver: "internal", message: { kind: "typed", type: "Deploy" } },
];

export class SimpleNftCollection implements Contract {
  static async init(master_address: Address, collection_index: bigint) {
    return await SimpleNftCollection_init(master_address, collection_index);
  }

  static async fromInit(master_address: Address, collection_index: bigint) {
    const init = await SimpleNftCollection_init(
      master_address,
      collection_index
    );
    const address = contractAddress(0, init);
    return new SimpleNftCollection(address, init);
  }

  static fromAddress(address: Address) {
    return new SimpleNftCollection(address);
  }

  readonly address: Address;
  readonly init?: { code: Cell; data: Cell };
  readonly abi: ContractABI = {
    types: SimpleNftCollection_types,
    getters: SimpleNftCollection_getters,
    receivers: SimpleNftCollection_receivers,
    errors: SimpleNftCollection_errors,
  };

  private constructor(address: Address, init?: { code: Cell; data: Cell }) {
    this.address = address;
    this.init = init;
  }

  async send(
    provider: ContractProvider,
    via: Sender,
    args: { value: bigint; bounce?: boolean | null | undefined },
    message: CollectionSetupParams | "Mint" | GetRoyaltyParams | Deploy
  ) {
    let body: Cell | null = null;
    if (
      message &&
      typeof message === "object" &&
      !(message instanceof Slice) &&
      message.$$type === "CollectionSetupParams"
    ) {
      body = beginCell().store(storeCollectionSetupParams(message)).endCell();
    }
    if (message === "Mint") {
      body = beginCell().storeUint(0, 32).storeStringTail(message).endCell();
    }
    if (
      message &&
      typeof message === "object" &&
      !(message instanceof Slice) &&
      message.$$type === "GetRoyaltyParams"
    ) {
      body = beginCell().store(storeGetRoyaltyParams(message)).endCell();
    }
    if (
      message &&
      typeof message === "object" &&
      !(message instanceof Slice) &&
      message.$$type === "Deploy"
    ) {
      body = beginCell().store(storeDeploy(message)).endCell();
    }
    if (body === null) {
      throw new Error("Invalid message type");
    }

    await provider.internal(via, { ...args, body: body });
  }

  async getGetMasterData(provider: ContractProvider) {
    let builder = new TupleBuilder();
    let source = (await provider.get("get_master_data", builder.build())).stack;
    const result = loadGetterTupleCollectionMasterData(source);
    return result;
  }

  async getGetCollectionData(provider: ContractProvider) {
    let builder = new TupleBuilder();
    let source = (await provider.get("get_collection_data", builder.build()))
      .stack;
    const result = loadGetterTupleCollectionData(source);
    return result;
  }

  async getGetNftAddressByIndex(
    provider: ContractProvider,
    item_index: bigint
  ) {
    let builder = new TupleBuilder();
    builder.writeNumber(item_index);
    let source = (
      await provider.get("get_nft_address_by_index", builder.build())
    ).stack;
    let result = source.readAddressOpt();
    return result;
  }

  async getGetNftItemInit(provider: ContractProvider, item_index: bigint) {
    let builder = new TupleBuilder();
    builder.writeNumber(item_index);
    let source = (await provider.get("getNftItemInit", builder.build())).stack;
    const result = loadGetterTupleStateInit(source);
    return result;
  }

  async getGetNftContent(
    provider: ContractProvider,
    index: bigint,
    individual_content: Cell
  ) {
    let builder = new TupleBuilder();
    builder.writeNumber(index);
    builder.writeCell(individual_content);
    let source = (await provider.get("get_nft_content", builder.build())).stack;
    let result = source.readCell();
    return result;
  }

  async getGetSampleNftContent(provider: ContractProvider) {
    let builder = new TupleBuilder();
    let source = (await provider.get("get_sample_nft_content", builder.build()))
      .stack;
    let result = source.readCellOpt();
    return result;
  }

  async getRoyaltyParams(provider: ContractProvider) {
    let builder = new TupleBuilder();
    let source = (await provider.get("royalty_params", builder.build())).stack;
    const result = loadGetterTupleRoyaltyParams(source);
    return result;
  }
}
