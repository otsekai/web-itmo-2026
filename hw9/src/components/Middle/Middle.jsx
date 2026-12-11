import React from 'react';
import Aside from "./Aside/Aside";

const Middle = ({posts, page, openPost}) => {

    return (
        <div className="middle">
            <Aside posts={posts} openPost={openPost} />
            <main>
                {page}
            </main>
        </div>
    );
};

export default Middle;
