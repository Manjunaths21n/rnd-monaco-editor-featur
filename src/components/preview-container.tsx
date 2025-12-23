/* eslint-disable @typescript-eslint/no-explicit-any */
import { memo, useEffect, useState } from "react";
import styled from "styled-components";
import { useAppSelector } from "../hooks";
import { Preview } from "./preview/preview-component";
import { dummyFilesList } from "./constanta";

export const PreviewContainer = memo(()=>{
    const showPreview = useAppSelector(State => State.app.showPreview);
    const [consoleLogs, setConsoleLogs] = useState<any[]>([]);

    useEffect(() => {
      const handler = (event: { data: { type: string; value: any; }; }) => {
        if (event.data.type === "iframe-log") {
          setConsoleLogs((prev) => [...prev, event.data.value]);
        }
      };
  
      window.addEventListener("message", handler);
      return () => window.removeEventListener("message", handler);
    }, []);
    return(
        showPreview && <StyledPreviewContainer>
            Preview...!
            <Preview entryFile={'index.js'} files={dummyFilesList}/>
            <div style={{ flex: 1, padding: "10px", color: "#0f0" }}>
        <h3>Console Output</h3>
        {consoleLogs.map((log, i) => (
          <div key={i}>{log.join(" / ")}</div>
        ))}
      </div>
          </StyledPreviewContainer>
    )
});

const StyledPreviewContainer = styled.div`
border-left: 1px solid gray;
width: 50%;
height: 100%;
display: flex;
flex-direction: column;
`;