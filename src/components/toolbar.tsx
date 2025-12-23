import { memo, useCallback } from "react";
import styled from "styled-components";
import { useAppDispatch, useAppSelector } from "../hooks";
import { setShowPreview } from "../store";

export const EditorToolbar = memo(() => {

    const dispatch = useAppDispatch()
    const showPreview = useAppSelector(State => State.app.showPreview);

    const onPreview = useCallback(() => {
        dispatch(setShowPreview(!showPreview))
    }, [dispatch, showPreview]);

    return (
        <div style={{
            height: 'auto', minHeight: '40px', width: '100%', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
            borderBottom: '1px solid gray', boxSizing: 'border-box', padding: '0px 5px'
        }}>
            <div style={{
                display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'
            }}>

                <StyledToolbarElement>File</StyledToolbarElement>
                <StyledToolbarElement >Run</StyledToolbarElement>
                <StyledToolbarElement >Terminal</StyledToolbarElement>
            </div>
            <div style={{
                display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'
            }}>

                <StyledPreviewButton showPreview={showPreview} onClick={onPreview}>{showPreview?'>>| Preview':'|<< Preview'}</StyledPreviewButton>

            </div>
        </div>
    );
});

const StyledToolbarElement = styled.div`
border-radius: 5px;
padding: 0px 5px;
align-content: center;
box-sizing: border-box;
height: 30px;
&:hover{
    cursor: pointer;
    background-color: #dadddf;
}    
&:not(:last-child){
    border-right: 1px solid #dadddf
}
`;

const StyledPreviewButton = styled(StyledToolbarElement) <{ showPreview: boolean }>`
    background-color: ${({ showPreview }) => (showPreview ? '#dadddf' : 'none')};
`
