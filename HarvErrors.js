// 参考了 [[:en:User:Svick/HarvErrors.js]]，提升了性能。
(() => {
    const init = () => {
        const citeLinks = document.querySelectorAll('a[href^="#CITEREF"]');
        if (!citeLinks.length) return;
        const missingIds = new Set();
        const checkedIds = new Set();
        // 第一遍：收集所有缺失的ID
        for (const link of citeLinks) {
            const targetId = link.hash.slice(1);
            if (!checkedIds.has(targetId)) {
                checkedIds.add(targetId);
                if (!document.getElementById(targetId)) {
                    missingIds.add(targetId);
                }
            }
        }
        if (!missingIds.size) return; // 无错误时不进行DOM操作

        // 第二遍：批量添加错误提示
        const fragment = document.createDocumentFragment();
        const template = document.createElement('template');
        template.innerHTML = ' <strong class="error">哈佛引用格式错误</strong>';

        for (const link of citeLinks) {
            if (missingIds.has(link.hash.slice(1))) {
                const error = template.content.cloneNode(true);
                link.after(error);
            }
        }
    };

    // 根据文档状态选择执行时机
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();