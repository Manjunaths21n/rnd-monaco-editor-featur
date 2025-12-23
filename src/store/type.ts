export type SelectableActivity = 'folder' | 'diffFolder' | 'settings';

// [key: string]: {code?:string, path:string, files?: FolderStructure};
export type FolderStructure = {
    name:string;
    path:string;
    type:string;
    children?:FolderStructure[];
};



export interface IAppInitialState {
    showPreview: boolean,
    activityBar: {
        selectedActivity: SelectableActivity
    }
    sideBar: {
        showSideBar:boolean;
        currentSelectedfolder: string;
        currentSelectedFile: string;
        expendedSideBarSections: string[];
        folderStructure:FolderStructure[]

    },
    editorContainer:{
        temporaryViewFile:string,
        editFiles:string[],
    }
}