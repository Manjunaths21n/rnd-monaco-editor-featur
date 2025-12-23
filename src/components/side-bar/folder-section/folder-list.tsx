import { memo, useState } from 'react';
import { FolderSectionHeader } from './folder-list-header';
import {FileList} from './files-list';
import { useAppSelector } from '../../../hooks';

export const FolderList = memo(() => {
  const showSideBar = useAppSelector(State => State.app.sideBar.showSideBar);

  const [showFolderSection, setShowFolderSection] = useState(true);

  return showSideBar ?
    <div style={{
      height: '100%', minWidth: '150px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-start',
      borderRight: '1px solid gray'
    }}>
     <FolderSectionHeader setShowFolderSection={setShowFolderSection} showFolderSection={showFolderSection}/>
      {showFolderSection ? <FileList/> : <></>}
    </div>
    : null;
})

