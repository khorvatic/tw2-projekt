export const getPageCount = (itemCount, perPage) =>
  Math.max(1, Math.ceil(itemCount / perPage));

export const paginate = (items, page, perPage) => 
  items.slice((page - 1) * perPage, page * perPage);