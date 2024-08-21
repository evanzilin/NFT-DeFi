import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import "./scss/app.scss";
import Section from './components/section';
import CollectionCreateForm from './components/collectionCreateForm';
import NftMintForm from './components/nftMintForm';
import TonConnectBtn from './components/connectBtn';

const App = () => {

  return (
    <div className="app">
         <div className="snftBody">
            <TonConnectBtn />
            <div className="snftHeading">
                Simple NFT
            </div>
            <div className="snftContent">
            <Section>
              <h3>Create NFT collection:</h3>
                <CollectionCreateForm />
            </Section>
            <Section>
                <h3>Mint item</h3>
                <NftMintForm />
            </Section>
            <Section>
                Withdraw assets
            </Section>
            </div>
         </div>
    </div>
  );
};

export default App