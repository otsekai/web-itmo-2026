import React from 'react';

const Footer = ({
    countOfUsers,
    countOfPosts
}) => {
    return (
        <footer>
            <a href="#">Codehorses</a> 2099 by Mike Mirzayanov
            (count of users: {countOfUsers}) (count of posts: {countOfPosts})
        </footer>
    );
};

export default Footer;