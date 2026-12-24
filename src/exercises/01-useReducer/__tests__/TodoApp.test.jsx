import { render, screen, fireEvent } from '@testing-library/react';
import TodoApp from '../TodoApp';

const addTodo = (text) => {
    fireEvent.change(screen.getByRole('textbox', { name: 'New todo' }), { target: { value: text } });
    fireEvent.click(screen.getByRole('button', { name: 'Add' }));
};

describe('TodoApp', () => {
    it('adds todos and clears the input', () => {
        render(<TodoApp />);
        addTodo('Buy milk');
        addTodo('Walk dog');

        expect(screen.getAllByRole('listitem')).toHaveLength(2);
        expect(screen.getByRole('checkbox', { name: 'Buy milk' })).not.toBeChecked();
        expect(screen.getByRole('textbox', { name: 'New todo' })).toHaveValue('');
        expect(screen.getByText('2 items left')).toBeInTheDocument();
    });

    it('does not add a blank todo', () => {
        render(<TodoApp />);
        addTodo('   ');
        expect(screen.queryAllByRole('listitem')).toHaveLength(0);
        expect(screen.getByText('0 items left')).toBeInTheDocument();
    });

    it('toggles, filters and deletes', () => {
        render(<TodoApp />);
        addTodo('Buy milk');
        addTodo('Walk dog');

        fireEvent.click(screen.getByRole('checkbox', { name: 'Buy milk' }));
        expect(screen.getByRole('checkbox', { name: 'Buy milk' })).toBeChecked();
        expect(screen.getByText('1 item left')).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Active' }));
        expect(screen.getAllByRole('listitem')).toHaveLength(1);
        expect(screen.queryByRole('checkbox', { name: 'Buy milk' })).not.toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Completed' }));
        expect(screen.getByRole('checkbox', { name: 'Buy milk' })).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'All' }));
        fireEvent.click(screen.getByRole('button', { name: 'Delete Walk dog' }));
        expect(screen.getAllByRole('listitem')).toHaveLength(1);
        expect(screen.getByText('0 items left')).toBeInTheDocument();
    });

    it('clears completed todos', () => {
        render(<TodoApp />);
        addTodo('a');
        addTodo('b');
        fireEvent.click(screen.getByRole('checkbox', { name: 'a' }));
        fireEvent.click(screen.getByRole('button', { name: 'Clear completed' }));

        expect(screen.getAllByRole('listitem')).toHaveLength(1);
        expect(screen.getByRole('checkbox', { name: 'b' })).toBeInTheDocument();
    });
});
