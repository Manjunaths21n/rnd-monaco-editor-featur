import { memo, useCallback, useEffect, useState } from "react";
import { useAppSelector } from "../hooks";
import { EditorComponent } from "./editor";
import styled from "styled-components";

export const EditorContainer = memo(() => {
    const currentSelectedFile = useAppSelector(State => State.app.sideBar.currentSelectedFile)
    const showPreview = useAppSelector(State => State.app.showPreview);
    const [editorCode,setEditorCode]=useState('');
    
      const handleFileClick=useCallback(async(filePath: string) =>{
    const res = await fetch(`user-app/${filePath}`);
    const content = await res.text();
    // console.log('res =>', res);
    console.log('content =>',content);
    // return content;
    setEditorCode(content);
    // setActiveFilePath(filePath);
  },[])

  useEffect(()=>{
    currentSelectedFile&&handleFileClick(currentSelectedFile);
  },[handleFileClick, currentSelectedFile]);


    return (
        <StyledEditorContainer showPreview={showPreview}>
            <StyledEditorToolbar>

            </StyledEditorToolbar>
            <EditorComponent
                value={editorCode}
                path={`${currentSelectedFile}`}
                height="calc(100% - 30px)"
                width="100%"
            />
        </StyledEditorContainer>
    );
})

const StyledEditorContainer = styled.div<{ showPreview: boolean }>`
width: ${({ showPreview }) => (showPreview ? '50%' : '100%')};
height: 100%;
`;

const StyledEditorToolbar = styled.div`
    height: 30px;
    border-bottom: 1px solid #dadddf;
    box-sizing: border-box;
`;


