import expresso from './index.js';

const app = expresso();

app.use(expresso.json());

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next?.();
})

app.post('/users/:id', (req, res) => {
    console.log(req.body);
    console.log(req.params);
    console.log(req.path);
    res.json({ created: true });
});
app.get('/users', (req, res) => {
    let users = [{
        id: 1,
        name: "Ziad"
    },
    {
        id: 2,
        name: "Ahmed"
    }]
    res.json(users);
});

app.listen(3000, () => console.log('running'));