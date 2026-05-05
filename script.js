class TreeNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinaryTree {
    constructor() {
        this.root = null;
    }

    insert(value) {
        const newNode = new TreeNode(value);
        
        if (this.root === null) {
            this.root = newNode;
            return;
        }

        let current = this.root;
        while (true) {
            if (value < current.value) {
                if (current.left === null) {
                    current.left = newNode;
                    return;
                }
                current = current.left;
            } else if (value > current.value) {
                if (current.right === null) {
                    current.right = newNode;
                    return;
                }
                current = current.right;
            } else {
                return;
            }
        }
    }

    inorder(node = this.root, result = []) {
        if (node !== null) {
            this.inorder(node.left, result);
            result.push(node.value);
            this.inorder(node.right, result);
        }
        return result;
    }

    preorder(node = this.root, result = []) {
        if (node !== null) {
            result.push(node.value);
            this.preorder(node.left, result);
            this.preorder(node.right, result);
        }
        return result;
    }

    postorder(node = this.root, result = []) {
        if (node !== null) {
            this.postorder(node.left, result);
            this.postorder(node.right, result);
            result.push(node.value);
        }
        return result;
    }

    clear() {
        this.root = null;
    }
}

let tree = new BinaryTree();
let canvas, ctx;

window.addEventListener('DOMContentLoaded', () => {
    canvas = document.getElementById('treeCanvas');
    ctx = canvas.getContext('2d');
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    [50, 30, 70, 20, 40, 60, 80].forEach(val => tree.insert(val));
    drawTree();
    
    document.getElementById('nodeValue').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') insertNode();
    });
});

function resizeCanvas() {
    canvas.width = canvas.parentElement.offsetWidth - 40;
    canvas.height = 400;
    drawTree();
}

function insertNode() {
    const input = document.getElementById('nodeValue');
    const value = parseInt(input.value);
    
    if (isNaN(value)) {
        showOutput('// Error: Introdu un număr valid!');
        return;
    }
    
    tree.insert(value);
    input.value = '';
    drawTree();
    showOutput(`// Nodul ${value} a fost inserat`);
}

function clearTree() {
    tree.clear();
    drawTree();
    showOutput('// Arborele a fost șters');
}

function traverseInorder() {
    const result = tree.inorder();
    showOutput(`// Inordine (SRD): ${result.join(' → ')}`);
}

function traversePreorder() {
    const result = tree.preorder();
    showOutput(`// Preordine (RSD): ${result.join(' → ')}`);
}

function traversePostorder() {
    const result = tree.postorder();
    showOutput(`// Postordine (SDR): ${result.join(' → ')}`);
}

function showOutput(message) {
    document.getElementById('output').textContent = message;
}

function drawTree() {
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (tree.root === null) {
        ctx.font = '16px Consolas';
        ctx.fillStyle = '#8b949e';
        ctx.textAlign = 'center';
        ctx.fillText('// Arborele este gol', canvas.width / 2, canvas.height / 2);
        return;
    }
    
    const height = getHeight(tree.root);
    const startX = canvas.width / 2;
    const startY = 40;
    const levelHeight = Math.min(70, (canvas.height - 80) / height);
    
    drawNode(tree.root, startX, startY, canvas.width / 4, levelHeight);
}

function drawNode(node, x, y, offsetX, levelHeight) {
    if (node === null) return;
    
    const radius = 22;
    
    ctx.strokeStyle = '#30363d';
    ctx.lineWidth = 2;
    
    if (node.left !== null) {
        const childX = x - offsetX;
        const childY = y + levelHeight;
        
        ctx.beginPath();
        ctx.moveTo(x, y + radius);
        ctx.lineTo(childX, childY - radius);
        ctx.stroke();
        
        drawNode(node.left, childX, childY, offsetX / 2, levelHeight);
    }
    
    if (node.right !== null) {
        const childX = x + offsetX;
        const childY = y + levelHeight;
        
        ctx.beginPath();
        ctx.moveTo(x, y + radius);
        ctx.lineTo(childX, childY - radius);
        ctx.stroke();
        
        drawNode(node.right, childX, childY, offsetX / 2, levelHeight);
    }
    
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = '#238636';
    ctx.fill();
    ctx.strokeStyle = '#2ea043';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px Consolas';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(node.value, x, y);
}

function getHeight(node) {
    if (node === null) return 0;
    return Math.max(getHeight(node.left), getHeight(node.right)) + 1;
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

console.log('%c// Arbori Binari - Informatică XII', 'color: #58a6ff; font-size: 16px; font-weight: bold;');
console.log('%c// Site educațional pentru structuri de date', 'color: #7ee787; font-size: 12px;');