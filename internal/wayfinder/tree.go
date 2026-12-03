package wayfinder

import (
	"strconv"
	"strings"
)

// node is one level of the namespace tree behind the barrel files, built as
// Laravel's Collection::undot builds it. A leaf holds a group of routes.
type node struct {
	keys     []string
	children map[string]*node
	leaf     bool
}

func undot(keys []string, groups map[string][]Route) *node {
	root := &node{}
	for _, key := range keys {
		if len(groups[key]) > 0 {
			root.set(strings.Split(key, "."))
		}
	}

	return root
}

// set adds a leaf at path. As in Arr::set, a leaf in the way becomes an empty
// namespace, and the leaf replaces whatever already sat at path.
func (n *node) set(path []string) {
	current := n
	for _, key := range path[:len(path)-1] {
		child, ok := current.children[key]
		if !ok || child.leaf {
			child = &node{}
			current.put(key, child)
		}
		current = child
	}

	current.put(path[len(path)-1], &node{leaf: true})
}

func (n *node) put(key string, child *node) {
	if n.children == nil {
		n.children = map[string]*node{}
	}
	if _, ok := n.children[key]; !ok {
		n.keys = append(n.keys, key)
	}
	n.children[key] = child
}

// isList reports whether PHP's array_is_list holds for the node: it is a
// leaf, or its keys are the integers 0, 1, 2, and so on.
func (n *node) isList() bool {
	if n.leaf {
		return true
	}
	for i, key := range n.keys {
		if key != strconv.Itoa(i) {
			return false
		}
	}

	return true
}
