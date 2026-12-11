import React, {useCallback, useRef, useState} from 'react';

const Register = ({
    users,
    setUser,
    createUser,
    setPage
}) => {

    const loginInputRef = useRef(null);
    const nameInputRef = useRef(null);
    const passwordInputRef = useRef(null);
    const [error, setError] = useState(null);

    const onRegister = useCallback(() => {
        const login = loginInputRef.current.value;
        const name = nameInputRef.current.value;
        const password = passwordInputRef.current.value;

        if (login.trim().length === 0 || password.length === 0) {
            setError('Password or login could not be empty');
            return;
        }
        if (!/^[a-z]{3,16}$/.test(login)) {
            setError('Login must be from 3 to 16 lowercase symbols');
            return;
        }
        if (name.trim().length === 0 || name.trim().length > 32) {
            setError('Name must be from 1 to 32 symbols');
            return;
        }
        const checkUnique = users.find((user) => user.login === login);
        if (checkUnique) {
            setError('User with such login already exists');
        } else {
            const newUser = createUser({
                login: login,
                name: name,
            });
            setUser(newUser);
            setPage('index');
        }
    }, [users, createUser, setUser, setPage]);

    return (
        <div className="register form-box">
            <div className="header">Register</div>
            <div className="body">
                <form method="" action="" onSubmit={event => {
                    event.preventDefault();
                    onRegister();
                }}>
                    <input type="hidden" name="action" value="register" />
                    <div className="field">
                        <div className="name">
                            <label htmlFor="login">Login</label>
                        </div>
                        <div className="value">
                            <input
                                autoFocus
                                name="login"
                                ref={loginInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="name">Name</label>
                        </div>
                        <div className="value">
                            <input
                                name="name"
                                ref={nameInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="password">Password</label>
                        </div>
                        <div className="value">
                            <input
                                name="password"
                                type="password"
                                ref={passwordInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    {error
                        ? <div className="error">{error}</div>
                        : null
                    }
                    <div className="button-field">
                        <input type="submit" value="Register" />
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;