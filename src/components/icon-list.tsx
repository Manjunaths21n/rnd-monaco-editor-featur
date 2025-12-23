import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import type { SelectableActivity } from "../store/type";
import styled from "styled-components";
import { setSelectedActiveBar } from "../store/app-slice";

const iconList: { name: SelectableActivity, src: string, position: 'top' | 'bottom', height: number, width: number }[] = [
    {
        name: 'folder',
        position: 'top',
        height: 20,
        width: 20,
        src: 'data:image/png;base64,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'
    },
    {
        name: 'diffFolder',
        position: 'top',
        height: 30,
        width: 30,
        src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSJIm_WEljgXeF2943y2m8uLYkZN9nUbRbTg&s'
    },
    {
        name: 'settings',
        position: 'bottom',
        height: 20,
        width: 20,
        src: 'data:image/png;base64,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'
    }
];

export const IconList = () => {
    const dispatch = useAppDispatch()
    const selectedActivityBar = useAppSelector(State => State.app.activityBar.selectedActivity);

    const getTopIcons = useCallback(() => {
        const itemList = iconList.filter(info => info.position === 'top');
        return itemList.map(({ name, src, height, width }) => (
            <StyledActivityIconWrapper
                isSelected={name === selectedActivityBar}
                title={name}
                key={name}
                onClick={() => { dispatch(setSelectedActiveBar(name)) }}
            >
                <img src={src}
                    alt={name} width={width} height={height} />
            </StyledActivityIconWrapper>
        ))
    }, [selectedActivityBar, dispatch]);

    const getBottomIcons = useCallback(() => {
        const itemList = iconList.filter(info => info.position === 'bottom');
        return itemList.map(({ name, src, height, width }) => (
            <StyledActivityIconWrapper
                isSelected={name === selectedActivityBar}
                title={name}
                key={name}
                onClick={() => { dispatch(setSelectedActiveBar(name)) }}
            >
                <img src={src}
                    alt={name} width={width} height={height} />
            </StyledActivityIconWrapper>
        ))
    }, [selectedActivityBar, dispatch]);


    return (
        <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            justifyContent: 'space-between', width: '50px', height: '100%', borderRight: '1px solid gray'
        }}>
            <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', width: '100%', height: 'auto'
            }}>
                {getTopIcons()}
            </div>
            <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', width: '100%', height: 'auto'
            }}>
                {getBottomIcons()}
            </div>
        </div>
    );
};


const StyledActivityIconWrapper = styled.div<{ isSelected: boolean }>`
    display: flex;
    border-left: 4px solid ${({ isSelected }) => (isSelected ? 'blue' : 'transparent')};
    width: 100%;
    height: 40px;
    place-content: center;
    align-items: center;
    justify-items: center;
    box-sizing: border-box;
    
    &:hover{
        background-color: #dadddf;
    }
`;
