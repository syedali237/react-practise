const useTraverseTree = () => {
  function insertNode(tree: any, folderId: any, item: any, isFolder: any) {
    if (tree.id == folderId && tree.isFolder) {
      tree.items = tree.items || [];
      tree.items.unshift({
        id: new Date().getTime(),
        name: item,
        isFolder,
        items: [],
      });
      return tree;
    }

    // 2️⃣ If it's not a folder, stop recursion
    // if (!tree.items) return tree;

    // 3️⃣ Recurse
    let latestnode = [];
    latestnode = tree.items.map((obj: any) =>
      insertNode(obj, folderId, item, isFolder)
    );

    return { ...tree, items: latestnode };
  }

  return { insertNode };
};

export default useTraverseTree;
