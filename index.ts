

export const effect = <T>(f: (x: T) => any | void) =>
    (x: T): T =>
        (f(x), x);


export const asyncEffect = <T>(f: (x: T) => any | void | Promise<any | void>) =>
    (x: T): Promise<T> =>
        Promise.resolve(f(x)).then(() => x);

