const tabBlocks = document.querySelectorAll('.tab_content_block');
const tabsParent = document.querySelector('.tab_content_items');
const tabs = document.querySelectorAll('.tab_content_item');

const showBlock = (index) => {
    tabBlocks.forEach((item, i) => item.classList.toggle('active', i === index));
    tabs.forEach((item, i) => item.classList.toggle('tab_content_item_active', i === index));
};

tabsParent.onclick = (event) => {
    const selectedElement = event.target.closest('.tab_content_item');
    if (!selectedElement) return;

    const selectedIndex = [...tabs].indexOf(selectedElement);
    showBlock(selectedIndex);
};

showBlock(0);

setInterval(() => {
    const activeIndex = [...tabBlocks].findIndex(item => item.classList.contains('active'));
    const nextIndex = (activeIndex + 1) % tabBlocks.length;
    showBlock(nextIndex);
}, 5000);
