import type { IAppInitialState } from "./type";

export const dummyFilesList = {
    "index.js":  {
        path:'/index.js',
        code:"import App from './App.js'; \nconsole.log(App);"
    },
    "App.js": {
        path:'/App.js',
        code:"export default 'Hello App!'"
    },
    "src":{
        path:'/src',
        files:{
            'main.tsx':{
                path:'/src/main.tsx',
                code:''
            }
        }
    }
  };
  

export const AppInitialState: IAppInitialState = {
    showPreview:true,
    activityBar: {
        selectedActivity: 'folder'
    },
    sideBar: {
        showSideBar: true,
        currentSelectedFile: '',
        currentSelectedfolder: '',
        expendedSideBarSections:[],
        folderStructure:[]
    },
    editorContainer:{
        temporaryViewFile:'',
        editFiles:[],

    }
}