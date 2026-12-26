// State Machine Pattern - Data driven UI

import { useState } from "react";


export default function FileExplorer({data = Fdata}) {

    const [explorer, setExplored] = useState(data);

    function GetLastElem(path){
        const arrIdx = path.split('/').filter(v => !!v).map(Number);
        // from 0 to second-last element 
        // In `reduce` we can't directly pass the data because we are getting it from props so 
        // we made a state value and made a local copy of data to use. 
        const newExplorer = structuredClone(explorer); // Because we have to modify data. 
        const secondLastElem = arrIdx.slice(0, -1).reduce(function(acc, next){
            return acc[next].children;
        }, newExplorer);
    
        const lastIdx = arrIdx.at(-1);
        const lastElem = secondLastElem[lastIdx];  // get the clicked folder
        setExplored(newExplorer)
        return lastElem;
    };

    function handleExpand(path){
        return () => {
            const lastElem = GetLastElem(path)
            lastElem.isExpanded = !lastElem.isExpanded;
        };
    };

    function handleAddFile(path){
        return () => {
            const lastElem = GetLastElem(path);
            lastElem.isExpanded = true;
            // lastElem.children.push({
            //     id: new Date().getTime(),
            //     name: "New File",
            //     type: 'add-folder',
            // });
            lastElem.children = [
                {
                    id: new Date().getTime(),
                    name: "",
                    type: 'add-file',
                },
                ...lastElem.children
            ];
        };
    };

    function handleAddFolder(path){
        return () => {
            const lastElem = GetLastElem(path);
            lastElem.isExpanded = true;
            // lastElem.children.push({
            //     id: new Date().getTime(),
            //     name: "New File",
            //     type: 'add-folder',
            // });
            lastElem.children = [
                {
                    id: new Date().getTime(),
                    name: "",
                    type: 'add-folder',
                },
                ...lastElem.children
            ];
        };
    };

    function handleKeyDown(path){
        return (e) => {
            if(e.key === "Enter"){
                const folderName = e.target.value;

                const arrIdx = path.split('/').filter(v => !!v).map(Number);
                const newExplorer = structuredClone(explorer);
                const secondLastElem = arrIdx.slice(0, -1).reduce(function(acc, next){
                    return acc[next].children;
                }, newExplorer);

                const newFolder = {
                    id: new Date().getTime(),
                    name: folderName,
                    type: "folder",
                    children: []
                };
                secondLastElem[0] = newFolder;
                setExplored(newExplorer);
            };
        };
    };

    function handleKeyDownFile(path){
        return (e) => {
            if(e.key === "Enter"){
                const fileName = e.target.value;

                const arrIdx = path.split('/').filter(v => !!v).map(Number);
                const newExplorer = structuredClone(explorer);
                const secondLastElem = arrIdx.slice(0, -1).reduce(function(acc, next){
                    return acc[next].children;
                }, newExplorer);

                const newFile = {
                    id: new Date().getTime(),
                    name: fileName,
                    type: "file",
                    children: []
                };
                secondLastElem[0] = newFile;
                setExplored(newExplorer);
            };
        };
    }

  return <div className=" bg-black/20 p-6 rounded-md">
    <Tree 
        data={explorer} 
        handleExpand={handleExpand} 
        handleAddFolder={handleAddFolder}
        handleAddFile={handleAddFile}
        handleKeyDown={handleKeyDown}
        handleKeyDownFile={handleKeyDownFile}
    />
  </div>; 
};



// path - to traverse and have open/close feature on folders
function Tree({data, path = '', handleExpand, handleAddFolder, handleAddFile, handleKeyDown, handleKeyDownFile}) { 
  return <div className="flex flex-col items-start justify-start gap-2 ml-4">
        {
            data.map((folderData, idx) => {

                let localPath = `${path}/${idx}`;
                const icon = folderData.type === 'folder' ? '📁' : '📄';

                return <div key={idx} className="w-full">
                    <div className="text-white text-lg capitalize ">
                        <div className="flex gap-4 justify-between">
                            <div onClick={handleExpand(localPath)}>
                                {!!folderData.name && icon}
                                {folderData.name}
                            </div>
                            {
                                folderData.type === 'folder' && 
                                <>
                                    <button onClick={handleAddFolder(localPath)}> 📁 </button>
                                    <button onClick={handleAddFile(localPath)}> 📄 </button>
                                </>
                            }
                        </div>
                        {
                            folderData.type === 'add-folder'  
                                &&
                            <input onKeyDown={handleKeyDown(localPath)} className="bg-white text-black" type="text" autoFocus />
                        }
                        {
                            folderData.type === 'add-file'  
                                &&
                            <input onKeyDown={handleKeyDownFile(localPath)} className="bg-white text-black" type="text" autoFocus />
                        }
                        {
                            folderData.isExpanded 
                                &&
                            folderData.type === 'folder' 
                                &&
                            <Tree 
                                path={localPath}        
                                handleExpand={handleExpand} 
                                data={folderData.children} 
                                handleAddFolder={handleAddFolder}
                                handleAddFile={handleAddFile}
                                handleKeyDown={handleKeyDown}
                                handleKeyDownFile={handleKeyDownFile}
                            />
                        }

                    </div>
                </div>
            })
        }
    </div>;
};


const Fdata = [
    {
        id: 1,
        name: "galaxy",
        type: "folder",
        children: [
            {
                id: 2,
                name: "solar",
                type: "folder",
                children: [
                    {
                        id: 3,
                        name: "earth",
                        type: "file"
                    },
                    {
                        id: 4,
                        name: "mars",
                        type: "folder",
                        children: [
                            {
                                id: 5,
                                name: "olympus",
                                type: "file"
                            }
                        ]
                    }
                ]
            }
        ]
    }
];
