import { memo, useCallback, useState } from 'react';
import styled from 'styled-components';
import { useAppDispatch, useAppSelector } from '../../../hooks';
import { setCurrentSelectedFile } from '../../../store';
import type { FolderStructure } from '../../../store/type';
import { expandIcon, collapseIcon } from './constants';
import { StyledExpandedImg, StyledCollapsedImg } from './folder-list-header';

const FolderRenderer = memo((props: { filesInfo: FolderStructure, onFileSelect: (fileName: string) => void, currentSelectedFile: string }) => {
    const { currentSelectedFile, filesInfo, onFileSelect } = props;
    const [showFolderSection, setShowFolderSection] = useState(true);


    return (
        <>
            <StyledItem
                title={filesInfo.name}
                key={filesInfo.name}
                onClick={() => { setShowFolderSection(preState => !preState) }}
                paddingLeft={ `${filesInfo.path.split('\\').length * 8}px`}
                >
                {showFolderSection ? <StyledExpandedImg
                    src={expandIcon}
                    alt='Collapsable'
                    height={8}
                    style={{ padding: '2px' }}
                    width={12}
                /> :
                    <StyledCollapsedImg
                        src={collapseIcon}
                        alt='Collapsable'
                        height={8}
                        style={{ padding: '2px' }}
                        width={12} />}
                {filesInfo.name}
            </StyledItem>
            {showFolderSection ? renderNestedFiles(filesInfo.children ?? [], onFileSelect, currentSelectedFile, `${filesInfo.path.split('\\').length * 19}px`) : null}
        </>
    );
});


function renderNestedFiles(filesInfo: FolderStructure[], onFileSelect: (fileName: string) => void, currentSelectedFile: string, paddingLeft?: string) {
    const itemList = [];

    for (const key of filesInfo) {
        const element = key;
        if (typeof element === "object" && element !== null && "children" in element) {
            itemList.push(<FolderRenderer currentSelectedFile={currentSelectedFile} filesInfo={element} onFileSelect={onFileSelect} />)
        } else if (typeof element === "object" && element !== null && "path" in element) {
            itemList.push(
                <StyledItem
                    title={element.name}
                    key={element.path}
                    paddingLeft={paddingLeft}
                    onClick={() => onFileSelect(element.path)}
                    style={{ backgroundColor: currentSelectedFile === element.path ? '#dadddf' : 'unset' }}
                >
                    {element.name}
                </StyledItem>
            );
        }
    }

    return itemList;
}


export const FileList = memo(() => {
    const dispatch = useAppDispatch()

    const currentSelectedFile = useAppSelector(State => State.app.sideBar.currentSelectedFile)
    const folderStructure = useAppSelector(State => State.app.sideBar.folderStructure)

    const onFileSelect = useCallback((fileName: string) => {
        dispatch(setCurrentSelectedFile(fileName));
    }, [dispatch]);

    return (<>{renderNestedFiles(folderStructure, onFileSelect, currentSelectedFile)}</>)
})

const StyledItem = styled.div<{ paddingLeft?: string }>`
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  display: flex;
  align-items: center;
  width: 100%;
   height: auto;
   padding-left: ${({ paddingLeft }) => (paddingLeft ?`${paddingLeft} !important`: '2px')};
    padding: 3px 2px;
     align-content: center;
      box-sizing: border-box;
  &:hover{
    cursor: pointer;
    background-color: #dadddf !important;
  }
`
