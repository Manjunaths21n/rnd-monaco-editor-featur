import { Editor } from "@monaco-editor/react";
import { memo } from "react";

interface IEditorComponentProps{
    value: string;
    path: string;
    height: string;
    width: string;
}

export const EditorComponent = memo((props:IEditorComponentProps)=>{
    const {path, value, height, width}=props;

    return(
        <div style={{height, width}}>
        <Editor
        value={value}
        language="javascript"
        height={'100%'}
        width={'100%'}
        path={path}
        />
        </div>
    )
});
