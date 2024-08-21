import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { TonConnectUIProvider, useTonConnectUI } from "@tonconnect/ui-react";
import "./scss/app.scss";
import Section from './components/section';
import CollectionCreateForm from './components/collectionCreateForm';
import NftMintForm from './components/nftMintForm';
import TonConnectBtn from './components/connectBtn';
import { tonMainfestUrl } from './config';

const App = () => {

  return (
    <div className="app">
      <TonConnectUIProvider manifestUrl={tonMainfestUrl}>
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
      </TonConnectUIProvider>
    </div>
  );
};

export default App