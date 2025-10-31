export const Response = (message, data, status = true, code) => {
    return {
        message: message,
        data: data,
        status: status,
        code: code,
    };
}
