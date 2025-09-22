import React, { useEffect, useState } from "react";
import { UrlItem } from "../types";
import { getFileStorageUrl, getFileStorageUrlSync } from "@/utils/storage";

const PageLinkSection = (props: UrlItem) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  
  useEffect(() => {
    if (props.img){
      getFileStorageUrl(props.img).then((res) => {
        setImageUrl(res)
    })}
  }, [props.img])

  return (
    <div className="pageLinkSection">
      <div className="blockInner">
        {props.img ? (
          <div className="blockInnerItem">
            <img
              src={imageUrl || getFileStorageUrlSync(props.img)}
              width="100"
              height="100"
            />
          </div>
        ) : null}
        <div className="blockInnerItem">
          <a href={props.url}>{props.title}</a>
        </div>
        {props.description ? (
          <div className="blockInnerItem">
            <p className="whitespace-pre-wrap">{props.description}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default PageLinkSection;
