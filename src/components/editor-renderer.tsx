import { IconList } from './icon-list'
import { EditorToolbar } from './toolbar';
import styled from 'styled-components';
import { PreviewContainer } from './preview-container';
import { EditorContainer } from './editor-container';
import { FolderList } from './side-bar';
import { useCallback, useEffect } from 'react';
import { useAppDispatch } from '../hooks';
import type { FolderStructure } from '../store/type';
import { setFolderStructure } from '../store';

export const EditorRenderer = () => {
  const dispatch = useAppDispatch()

  const _setFolderStructure = useCallback(async () => {
    const res = await fetch(`user-app-file-tree.json`);
    const content = await res.text();
    const parsedContent = JSON.parse(content) as FolderStructure[];
    console.log(parsedContent);
    // setUserAppFolderStructure(parsedContent); // Uncomment if you want to update local state as well
    dispatch(setFolderStructure(parsedContent));
  }, [dispatch]);

  useEffect(() => {
    _setFolderStructure();
  }, [setFolderStructure]);

  return (
    <div style={{
      height: '90%', width: '90%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center',
      border: '1px solid gray', boxSizing: 'border-box'
    }}>
      <EditorToolbar />
      <div style={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center', boxSizing: 'border-box' }}>

        <IconList />
        <FolderList />
        <StyledEditorPreviewContainer>
          <EditorContainer />
          <PreviewContainer />
        </StyledEditorPreviewContainer>
      </div>
    </div>
  )
}


const StyledEditorPreviewContainer = styled.div`
width: 100%;
height: 100%;
display: flex;
box-sizing: border-box;
`;


