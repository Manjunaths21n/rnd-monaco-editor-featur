import { createSlice, type PayloadAction, type WritableDraft } from "@reduxjs/toolkit";
import { AppInitialState } from "./constant";
import type { FolderStructure, IAppInitialState, SelectableActivity } from "./type";

const editorContainerReducers = {
    addFiletoEditFilesList: (state: WritableDraft<IAppInitialState>, actions: PayloadAction<string>) => {
        if (!state.editorContainer.editFiles.includes(actions.payload)) {
            state.editorContainer.editFiles.push(actions.payload);
        }

    },
    removeFileFromEditFilesList: (state: WritableDraft<IAppInitialState>, actions: PayloadAction<string>) => {
        if (state.editorContainer.editFiles.includes(actions.payload)) {
            state.editorContainer.editFiles = state.editorContainer.editFiles.filter(value => value !== actions.payload);
        }
    },
    setTemporaryViewFile: (state: WritableDraft<IAppInitialState>, actions: PayloadAction<string>) => {
        state.editorContainer.temporaryViewFile = actions.payload;
    }
}

const sideBarReducers = {
    setSelectedActiveBar: (state: WritableDraft<IAppInitialState>, actions: PayloadAction<SelectableActivity>) => {
        if (state.activityBar.selectedActivity === actions.payload) {
            state.sideBar.showSideBar = !state.sideBar.showSideBar;
        } else if (!state.sideBar.showSideBar) {
            state.sideBar.showSideBar = true;
        }
        state.activityBar.selectedActivity = actions.payload;
    },
    setFolderStructure: (state: WritableDraft<IAppInitialState>, actions: PayloadAction<FolderStructure[]>) => {
        // const nodes = actions.payload.path.split('/');
        // let path = '';
        state.sideBar.folderStructure = actions.payload;
        // nodes.forEach((node, index) => {
        //     path += (path ? '.' : '') + node;
        //     if (index === nodes.length - 1) {
        //         if (!state.sideBar.folderStructure[path]) {
        //             state.sideBar.folderStructure[path] = { code: actions.payload.code, path: actions.payload.path };
        //         }
        //     }

        // })

    }
    // updateFolderStructure: (state: WritableDraft<IAppInitialState>, actions: PayloadAction<{path:string, code:string}>) => {
    //     const nodes = actions.payload.path.split('/');
    //     let path = '';
    //     nodes.forEach((node, index) => {
    //         path += (path ? '.' : '') + node;
    //         if (index === nodes.length - 1) {
    //             if (state.sideBar.folderStructure[path]) {
    //                 state.sideBar.folderStructure[path] = { code: actions.payload.code, path: actions.payload.path };
    //             }
    //         }
    //     })
    // },
    // deldetFolderStructure: (state: WritableDraft<IAppInitialState>, actions: PayloadAction<{ path: string }>) => {
    //     const nodes = actions.payload.path.split('/');
    //     let path = '';
    //     nodes.forEach((node, index) => {
    //         if (index === nodes.length - 1) {
    //             delete state.sideBar.folderStructure[path];
    //         } else {
    //             path += `.${node}`;
    //         }

    //     })
       
    // },


}


const activityBarReducer = {
    setCurrentSelectedFile: (state: WritableDraft<IAppInitialState>, actions: PayloadAction<string>) => {
        state.sideBar.currentSelectedFile = actions.payload;
    },
    setCurrentSelectedFolder: (state: WritableDraft<IAppInitialState>, actions: PayloadAction<string>) => {
        state.sideBar.currentSelectedfolder = actions.payload;
    }
}


export const appSlice = createSlice({
    name: 'app-store',
    initialState: AppInitialState,
    reducers: {
        setShowPreview: (state, action: PayloadAction<boolean>) => {
            state.showPreview = action.payload;
        },
        ...sideBarReducers,
        ...activityBarReducer,
        ...editorContainerReducers
    }
})

export const {
    setSelectedActiveBar,
    setCurrentSelectedFile,
    setCurrentSelectedFolder,
    // deldetFolderStructure,
    setFolderStructure,
    // updateFolderStructure,
    setShowPreview,
    addFiletoEditFilesList,
    removeFileFromEditFilesList,
    setTemporaryViewFile
} = appSlice.actions;
export default appSlice.reducer;