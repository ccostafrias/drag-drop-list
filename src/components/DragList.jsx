import React, { useState, useRef } from "react";

import { motion, Reorder, scale, useDragControls } from "framer-motion";
import { s } from "framer-motion/client";

const initialItems = ["Item 1", "Item 2", "Item 3", "Item 4"];

export default function DragList() {
    const [items, setItems] = useState(initialItems.map((item, idx) => ({ name: item, completed: false, idx })))
    const [actualDrag, setActualDrag] = useState(null);
    const ref = useRef(null)

    const handleToggle = (idx) => {
        setItems(items.map(item => item.idx === idx ? { ...item, completed: !item.completed } : item));
    }


    return (
        <Reorder.Group  ref={ref} values={items} onReorder={setItems} className="flex flex-col w-full gap-3">
            {items.map(item => (
                <Task key={item.idx} item={item} onToggle={handleToggle} container={ref} actualDrag={actualDrag} setActualDrag={setActualDrag}/>
            ))}
        </Reorder.Group>
    );
}

function Task({ item, container, onToggle, actualDrag, setActualDrag }) {
    const controls = useDragControls()

    return (
        <Reorder.Item value={item}
            key={item.idx}
            className={`flex flex-row items-center gap-1 p-1 select-none relative rounded-[5px] ${actualDrag === item ? 'cursor-grabbing' : 'cursor-grab'}`}
            animate={{
                backgroundColor: actualDrag === item ? 'var(--c3)' : 'rgba(0, 0, 0, 0)',
                boxShadow: actualDrag === item ? '0 4px 8px rgba(0, 0, 0, .2)' : '0px 0px 0px rgba(0, 0, 0, 0)',
                zIndex: actualDrag === item ? 1 : 0,
                scale: actualDrag === item ? 1.1 : 1,
            }}
            transition={{ duration: .2}}
            dragListener={false}
            dragControls={controls}
            dragConstraints={container}
            onDragStart={() => setActualDrag(item)}
            onDragEnd={() => setActualDrag(null)}
            whileHover={{ scale: 1.02 }}
        >
            <Checkbox idx={item.idx} onChange={() => onToggle(item.idx)}/>
            <label className={`flex-1 ${actualDrag === item ? 'cursor-grabbing' : 'cursor-grab'}`} htmlFor={`task-${item.idx}`} onPointerDown={e => controls.start(e)}>
                <span className={item.completed ? 'line-through opacity-40' : ''}>{item.name}</span></label>
        </Reorder.Item>
    )
}

function Checkbox({ label, value, onChange, idx }) {
    return (
        <>
            <input type="checkbox" id={`task-${idx}`} checked={value} onChange={onChange} />
        </>
    )
}