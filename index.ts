

const effect = <T>(f: (x: T) => void | Promise<void>) =>
    (x: T): Promise<T> =>
        Promise.resolve(f(x)).then(() => x);


export default effect;
