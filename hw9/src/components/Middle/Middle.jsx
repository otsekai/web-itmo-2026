import React, {useMemo} from 'react';
import Aside from "./Aside/Aside";

const Middle = ({posts, page, openPost}) => {

    const aside = useMemo(() => {
        return (<Aside posts={posts} openPost={openPost}/>)
    }, [posts])

    return (
        <div className="middle">
            {aside}
            <main>
                {page}
            </main>
        </div>
    );
};

export default Middle;