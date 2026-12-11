import './App.css';
import Enter from './components/Middle/Main/Enter/Enter';
import WritePost from './components/Middle/Main/WritePost/WritePost';
import Index from './components/Middle/Main/Index/Index';
import React, {useCallback, useMemo, useState} from 'react';
import Middle from './components/Middle/Middle';
import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import Register from './components/Middle/Main/Register/Register';
import Users from './components/Middle/Main/Users/Users';
import Post from './components/Middle/Main/Post/Post';

function App({
    usersData,
    postsData
}) {

    const [user, setUser] = useState(null);
    const [users, setUsers] = useState(usersData);
    const [page, setPage] = useState('index');
    const [posts, setPosts] = useState(postsData);
    const [postId, setPostId] = useState(null);

    const countOfUsers = users.length;
    const countOfPosts = posts.length;

    const sortedPosts = useMemo(() => {
        if (!posts)
            return []
        return [...posts].sort((a, b) => b.id - a.id)
    }, [posts])

    const createPost = useCallback((post) => {
        setPosts((posts) => {
            const maxId = Math.max(0, ...posts.map((post) => post.id)) + 1;
            return [...posts, {
                ...post,
                id: maxId,
                comments: [],
            }];
        });
    }, []);

    const createUser = useCallback((user) => {
        setUsers((users) => {
            const maxId = Math.max(0, ...users.map((user) => user.id)) + 1;
            return [...users, {
                ...user,
                id: maxId
            }];
        });
    }, []);

    const openPost = (id) => {
        setPostId(id);
        setPage('post');
    };

    const makeComment = (id, text) => {
        if (!user || !text.trim()) {
            return;
        }

        // comment -> post
        setPosts(posts => posts.map(post => {
            if (post.id !== id) {
                return post;
            }

            const comments = post.comments ?? [];
            const maxId = Math.max(0, ...comments.map((comment) => comment.id)) + 1;

            const copy = {
                id: user.id,
                login: user.login,
                name: user.name,
            };

            return {
                ...post,
                comments: [
                    ...comments,
                    {
                        id: maxId,
                        text: text.trim(),
                        author: copy
                    }
                ]
            };
        }));
    };

    const getPage = page => {
        switch (page) {
            case 'index':
                return (<Index posts={sortedPosts} openPost={openPost}/>);
            case 'post': {
                const post = posts.find(post => post.id === postId)

                return (
                    <Post
                        key={postId}
                        post={post}
                        user={user}
                        makeComment={makeComment}
                        openPost={openPost}
                    />
                )
            }
            case 'enter':
                return (<Enter users={users} setUser={setUser} setPage={setPage} />);
            case 'register':
                return (<Register users={users} setUser={setUser} createUser={createUser} setPage={setPage} />);
            case 'writePost':
                return (<WritePost createPost={createPost} setPage={setPage} />);
            case 'users':
                return (<Users users={users} />);
            default:
                return (<Index posts={sortedPosts} openPost={openPost} />);
        }
    };

    return (
        <div className="App">
            <Header setUser={setUser} users={users} setPage={setPage} user={user} />
            <Middle
                posts={sortedPosts.slice(0, 2)}
                page={getPage(page)}
                openPost={openPost}
            />
            <Footer countOfUsers={countOfUsers} countOfPosts={countOfPosts} />
        </div>
    );
}

export default App;
