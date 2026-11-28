

export const effect = <T>(f: (x: T) => any) =>
    (x: T): T =>
        (f(x), x);


export const asyncEffect = <T>(f: (x: T) => any | Promise<any>) =>
    (x: T): Promise<T> =>
        Promise.resolve(f(x)).then(() => x);

