

export const manageExpiry = (title: any, setsavedTime: any) => {

    const expDate = localStorage.getItem(title + 'exp');
    if (!expDate)
        localStorage.setItem(title + 'exp', JSON.stringify(Date.now()));

    if (expDate) {
        const time = (Date.now() - JSON.parse(expDate));
        const calcedTime = time / 1000 / 3600;
            if (calcedTime >= 24) {
            console.info('saving_' + title);
            localStorage.removeItem('saving_' + title);
            localStorage.removeItem(title + 'exp');
            setsavedTime(0)
            return true;
        }
    }

}