import { memo } from 'react';
import styled from 'styled-components';
import { addFileIcon, addFolderIcon, collapseIcon, expandIcon } from './constants';


export const FolderSectionHeader = memo((props:{setShowFolderSection: React.Dispatch<React.SetStateAction<boolean>>, showFolderSection:boolean}) => {
  const {setShowFolderSection, showFolderSection}=props;
  // const dispatch = useAppDispatch()
  // const showSideBar = useAppSelector(State => State.app.sideBar.showSideBar);

  // const currentSelectedFile = useAppSelector(State => State.app.sideBar.currentSelectedFile)
  // const folderStructure = useAppSelector(State => State.app.sideBar.folderStructure)


  return (<StyledFolder onClick={() => { setShowFolderSection(preState => !preState) }}>
    <div style={{ display: 'flex', flexDirection: 'row', height: 30, alignItems: 'center' }}>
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
      <p>Folder</p>
    </div>
    <StyledIconsWrapper >
      <StyledFileFolderImg
        src={addFileIcon}
        alt="Insert File" width={15} height={15} style={{ padding: '5px' }} />
      <StyledFileFolderImg
        src={addFolderIcon}
        alt="Insert Folder" width={15} height={15} style={{ padding: '5px' }} />

    </StyledIconsWrapper>


  </StyledFolder>);
})


export const StyledCollapsedImg = styled.img`
rotate: 275deg;
`;

export const StyledExpandedImg = styled.img`
rotate: 0deg;
`;

const StyledFileFolderImg = styled.img`
border-radius: 30%;
&:hover{
  background-color: #dadddf !important;
}
`

const StyledIconsWrapper = styled.div`
  height:25;
  align-content:center; 
  box-sizing: border-box;
  width:25;
`;

const StyledFolder = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
  height: 30px;
  width: 100%;
  cursor: pointer;
`;
